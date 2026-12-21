// $262.agent, from go-quickjs's conformance/agent_test.go and source_phase_test.go.
// Copyright (c) 2026 The go-quickjs Authors (MIT).
package main

import (
	"context"
	"fmt"
	"sync"
	"time"

	"github.com/go-quickjs/go-quickjs"
	"github.com/go-quickjs/go-quickjs/internal/hostaccess"
	"github.com/go-quickjs/go-quickjs/internal/sharedmem"
	"github.com/go-quickjs/go-quickjs/internal/vm"
)

// $262.agent: concurrent agents, each a runtime of its own on a goroutine of
// its own, which the test's main agent shares memory with by broadcasting a
// SharedArrayBuffer, and which report back as strings.

// agentPool is the agents one test started.
type agentPool struct {
	newRuntime func() *quickjs.Runtime
	ctx        context.Context
	cancel     context.CancelFunc
	start      time.Time

	mu     sync.Mutex
	agents []*agent
	// failed is the first error an agent threw once it had started, which
	// the main agent is thrown the next time it waits on the agents.
	failed  error
	wg      sync.WaitGroup
	reports chan string
}

// agent is one running agent.
type agent struct {
	inbox chan broadcastMsg
	// taken is signalled when the agent has retrieved a broadcast.
	taken chan struct{}
	// done is closed when the agent stops.
	done chan struct{}
}

// broadcastMsg is a broadcast: shared memory and an Int32 or BigInt, written
// as a literal the agent can evaluate.
type broadcastMsg struct {
	mem any
	id  string
}

func newAgentPool(newRuntime func() *quickjs.Runtime) *agentPool {
	ctx, cancel := context.WithCancel(context.Background())
	return &agentPool{
		newRuntime: newRuntime, ctx: ctx, cancel: cancel, start: time.Now(),
		reports: make(chan string, 1024),
	}
}

// stop ends every agent and waits for them to be done.
func (p *agentPool) stop() {
	p.cancel()
	p.wg.Wait()
}

// fail records what an agent threw, unless the pool is stopping, when an
// agent's error is only the stop.
func (p *agentPool) fail(err error) {
	if err == nil || p.ctx.Err() != nil {
		return
	}
	p.mu.Lock()
	defer p.mu.Unlock()
	if p.failed == nil {
		p.failed = fmt.Errorf("agent: %w", err)
	}
}

// err is the first error an agent threw, or nil.
func (p *agentPool) err() error {
	p.mu.Lock()
	defer p.mu.Unlock()
	return p.failed
}

// now is monotonicNow: milliseconds since the pool was made.
func (p *agentPool) now() float64 {
	return float64(time.Since(p.start).Microseconds()) / 1000
}

// sleep blocks for ms milliseconds, or until the test ends. It throws what
// an agent threw, since whoever sleeps is waiting on the agents.
func (p *agentPool) sleep(ms float64) error {
	select {
	case <-time.After(time.Duration(ms * float64(time.Millisecond))):
	case <-p.ctx.Done():
	}
	return p.err()
}

// install gives the main agent's runtime the functions its $262.agent is
// made of.
func (p *agentPool) install(rt *quickjs.Runtime) error {
	for name, fn := range map[string]any{
		"agentStart": func(src string) error { return p.startAgent(src) },
		"agentBroadcast": func(sab, id quickjs.Value) error {
			return p.broadcast(sab, id)
		},
		// With no report waiting, it throws what an agent threw, which
		// would otherwise leave the test waiting for a report until its
		// time is up.
		"agentGetReport": func() (any, error) {
			select {
			case r := <-p.reports:
				return r, nil
			default:
				return nil, p.err()
			}
		},
		"agentSleep":        p.sleep,
		"agentMonotonicNow": p.now,
	} {
		if err := rt.Set(name, fn); err != nil {
			return err
		}
	}
	return nil
}

// agentMain is what a main agent's $262 has as agent.
const agentMain = `{
	start: agentStart,
	broadcast: agentBroadcast,
	getReport: agentGetReport,
	sleep: agentSleep,
	monotonicNow: agentMonotonicNow,
}`

// startAgent runs src in a new agent, returning once it has run.
func (p *agentPool) startAgent(src string) error {
	a := &agent{inbox: make(chan broadcastMsg), taken: make(chan struct{}), done: make(chan struct{})}
	started := make(chan error, 1)
	p.wg.Add(1)
	go func() {
		defer p.wg.Done()
		defer close(a.done)
		p.run(a, src, started)
	}()
	select {
	case err := <-started:
		if err != nil {
			return err
		}
	case <-p.ctx.Done():
		return p.ctx.Err()
	}
	p.mu.Lock()
	p.agents = append(p.agents, a)
	p.mu.Unlock()
	return nil
}

// run is an agent's goroutine: it runs the agent's script, then hands each
// broadcast to the function the script asked to receive them with.
func (p *agentPool) run(a *agent, src string, started chan<- error) {
	rt := p.newRuntime()
	defer rt.Close()
	// Stopping the pool stops whatever the agent is running, a callback
	// or an Atomics.wait with no timeout as well as a script.
	rt.AbortOn(p.ctx.Done())
	var receiver quickjs.Value
	for name, fn := range map[string]any{
		"agentReceiveBroadcast": func(f quickjs.Value) { receiver = f },
		"agentReport": func(s string) {
			select {
			case p.reports <- s:
			case <-p.ctx.Done():
			}
		},
		"agentLeaving":      func() {},
		"agentSleep":        p.sleep,
		"agentMonotonicNow": p.now,
	} {
		if err := rt.Set(name, fn); err != nil {
			started <- err
			return
		}
	}
	if _, err := rt.EvalContext(p.ctx, `var $262 = { agent: {
		receiveBroadcast: agentReceiveBroadcast,
		report: function (value) { agentReport(String(value)); },
		leaving: agentLeaving,
		sleep: agentSleep,
		monotonicNow: agentMonotonicNow,
	} };`); err != nil {
		started <- err
		return
	}
	if _, err := rt.EvalContext(p.ctx, src); err != nil {
		started <- fmt.Errorf("agent: %w", err)
		return
	}
	started <- nil
	for {
		select {
		case <-rt.Wake():
			// A waitAsync another agent settled, run with the test's time.
			_, err := rt.EvalContext(p.ctx, "undefined")
			p.fail(err)
		case msg := <-a.inbox:
			sab, err := sharedmem.Attach(rt, msg.mem)
			a.taken <- struct{}{}
			if err != nil {
				p.fail(err)
				continue
			}
			if !receiver.IsFunction() {
				continue
			}
			id, err := rt.EvalContext(p.ctx, msg.id)
			if err != nil {
				p.fail(err)
				continue
			}
			if _, err := receiver.Call(sab.(quickjs.Value), id); err != nil {
				p.fail(err)
				continue
			}
			p.fail(rt.RunJobs())
		case <-p.ctx.Done():
			return
		}
	}
}

// broadcast shares a SharedArrayBuffer and an id with every agent, returning
// once each has retrieved them.
func (p *agentPool) broadcast(sab, id quickjs.Value) error {
	mem, ok, err := sharedmem.Share(sab)
	if err != nil {
		return err
	}
	if !ok {
		return fmt.Errorf("broadcast requires a SharedArrayBuffer")
	}
	literal := id.String()
	if id.Kind() == quickjs.KindBigInt {
		literal += "n"
	}
	p.mu.Lock()
	agents := append([]*agent(nil), p.agents...)
	p.mu.Unlock()
	msg := broadcastMsg{mem: mem, id: literal}
	for _, a := range agents {
		select {
		case a.inbox <- msg:
			<-a.taken
		case <-a.done:
		case <-p.ctx.Done():
			return p.ctx.Err()
		}
	}
	return nil
}

const agentClean = `
	delete globalThis.agentStart; delete globalThis.agentBroadcast; delete globalThis.agentGetReport;
	delete globalThis.agentSleep; delete globalThis.agentMonotonicNow;`

type testModuleSource struct{}

func (testModuleSource) ModuleSourceClassName() string { return "Test262.ModuleSource" }

// installModuleSource provides test262's "<module source>" host module.
func installModuleSource(rt *quickjs.Runtime) error {
	r := hostaccess.VM(rt)
	proto, err := rt.AbstractModuleSource().Get("prototype")
	if err != nil {
		return err
	}
	source := vm.Obj(vm.HostObject(hostaccess.Unwrap(proto).Object(), testModuleSource{}))
	vm.HostSetModuleCompiler(r, func(name, _ string) (*vm.Module, bool, error) {
		if name != moduleSource {
			return nil, false, nil
		}
		return vm.HostDefineModule(r, vm.HostModule{
			Name: name, Source: source,
			Evaluate: func([]*vm.Object) ([]vm.Value, error) { return nil, nil },
		}), true, nil
	})
	return nil
}
