// goquickjs-run: a plain script/module runner for go-quickjs with test262's $262.
// Usage: goquickjs-run [--module] <file.js>
//
// The project's own `qjs` command runs files as CommonJS and has no $262, so this
// one does what its test262 runner (conformance/*_test.go) does: the same host
// functions, the same module loader, agents on goroutines of their own. It uses
// two internal packages for that, so install_engine.sh copies it into the
// go-quickjs tree (cmd/goquickjs-run) and builds it there. The engine itself runs
// with its defaults: interpreter, no JIT build tag.
//
// Portions adapted from go-quickjs, Copyright (c) 2026 The go-quickjs Authors (MIT).
package main

import (
	"context"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	_ "time/tzdata"

	quickjs "github.com/go-quickjs/go-quickjs"
	"github.com/go-quickjs/go-quickjs/stdlib"
)

const moduleSource = "<module source>"

func main() {
	args, module := os.Args[1:], false
	if len(args) > 0 && args[0] == "--module" {
		args, module = args[1:], true
	}
	if len(args) != 1 {
		fmt.Fprintln(os.Stderr, "usage: goquickjs-run [--module] <file.js>")
		os.Exit(2)
	}
	os.Exit(run(args[0], module))
}

func run(file string, module bool) int {
	src, err := os.ReadFile(file)
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		return 2
	}
	name, _ := filepath.Abs(file)

	rt := quickjs.New()
	defer rt.Close()
	loop := stdlib.NewLoop(rt)
	defer loop.Close()
	agents := newAgentPool(func() *quickjs.Runtime { return quickjs.New() })
	defer agents.stop()
	if err := install(rt, loop, agents); err != nil {
		fmt.Fprintln(os.Stderr, "goquickjs-run: setup:", err)
		return 2
	}

	ctx := context.Background()
	if module {
		_, err = rt.EvalModuleContext(ctx, name, string(src))
	} else {
		_, err = rt.EvalFileContext(ctx, name, string(src))
	}
	if err == nil {
		err = loop.Run(ctx)
	}
	if err == nil {
		err = agents.err()
	}
	if err != nil {
		fmt.Fprintln(os.Stderr, "Uncaught "+describe(err))
		return 1
	}
	return 0
}

// install sets print, timers, the module loader and $262.
func install(rt *quickjs.Runtime, loop *stdlib.Loop, agents *agentPool) error {
	if err := stdlib.Timers(rt, loop); err != nil {
		return err
	}
	if err := installModuleSource(rt); err != nil {
		return err
	}
	rt.SetModuleLoader(func(specifier, referrer string) (string, string, error) {
		if specifier == moduleSource {
			return "", specifier, nil
		}
		p := specifier
		if !filepath.IsAbs(p) {
			p = filepath.Join(filepath.Dir(referrer), p)
		}
		b, err := os.ReadFile(p)
		return string(b), p, err
	})

	// Called with nothing or with "", document.all's stand-in answers null.
	null, _ := rt.Eval("null")
	undefined, _ := rt.Eval("undefined")
	htmldda, err := rt.NewHTMLDDA(func(args ...quickjs.Value) quickjs.Value {
		if len(args) == 0 || (args[0].IsString() && args[0].String() == "") {
			return null
		}
		return undefined
	})
	if err != nil {
		return err
	}

	detach := func(rt *quickjs.Runtime, v quickjs.Value) error { return rt.DetachArrayBuffer(v) }
	gc := func() { runtime.GC() }
	var createRealm func() (quickjs.Value, error)
	createRealm = func() (quickjs.Value, error) {
		re, err := rt.NewRealm()
		if err != nil {
			return quickjs.Value{}, err
		}
		for n, v := range map[string]any{
			"__evalScript": re.Eval, "__createRealm": createRealm, "__detach": detach, "__gc": gc,
			"__source": rt.AbstractModuleSource(),
		} {
			if err := re.Set(n, v); err != nil {
				return quickjs.Value{}, err
			}
		}
		return re.Eval(`var $262 = { global: globalThis, evalScript: __evalScript, createRealm: __createRealm,
			detachArrayBuffer: __detach, gc: __gc };
			delete globalThis.__evalScript; delete globalThis.__createRealm; delete globalThis.__detach;
			delete globalThis.__gc; delete globalThis.__source; $262`)
	}

	hooks := map[string]any{
		"print": func(args ...quickjs.Value) {
			parts := make([]string, len(args))
			for i, a := range args {
				parts[i] = a.String()
			}
			fmt.Println(strings.Join(parts, " "))
		},
		"__evalScript":  func(rt *quickjs.Runtime, src string) (quickjs.Value, error) { return rt.Eval(src) },
		"__createRealm": createRealm,
		"__detach":      detach,
		"__gc":          gc,
		"__htmldda":     htmldda,
		"__source":      rt.AbstractModuleSource(),
	}
	for n, v := range hooks {
		if err := rt.Set(n, v); err != nil {
			return fmt.Errorf("%s: %w", n, err)
		}
	}
	if err := agents.install(rt); err != nil {
		return err
	}
	_, err = rt.Eval(`Object.defineProperty(globalThis, "$262", { writable: true, configurable: true, value: {
		global: globalThis, evalScript: __evalScript, createRealm: __createRealm, detachArrayBuffer: __detach,
		gc: __gc, IsHTMLDDA: __htmldda, AbstractModuleSource: __source, agent: ` + agentMain + ` } });
	delete globalThis.__evalScript; delete globalThis.__createRealm; delete globalThis.__detach;
	delete globalThis.__gc; delete globalThis.__htmldda; delete globalThis.__source;` + agentClean)
	return err
}

// describe words an error as "Name: message", the way the harness reads it.
func describe(err error) string {
	var syn *quickjs.SyntaxError
	if errors.As(err, &syn) {
		// "quickjs: SyntaxError: unexpected ... (file:line:column)"
		_, msg, _ := strings.Cut(syn.Error(), "SyntaxError: ")
		return "SyntaxError: " + msg
	}
	var js *quickjs.Error
	if !errors.As(err, &js) {
		return "Error: " + err.Error()
	}
	v := js.Value()
	if !v.IsObject() {
		return v.String()
	}
	str := func(v quickjs.Value, key string) string {
		if p, err := v.Get(key); err == nil && p.IsString() {
			return p.String()
		}
		return ""
	}
	name := str(v, "name")
	if name == "" {
		// test262's Test262Error has no name of its own.
		if c, err := v.Get("constructor"); err == nil && c.IsObject() {
			name = str(c, "name")
		}
	}
	if name == "" {
		return js.Error()
	}
	return name + ": " + str(v, "message")
}
