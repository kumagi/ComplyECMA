// host-vm.cjs — test262 host for the runtimes that embed an engine behind
// node:vm (Node.js, Bun). Usage: <runtime> host-vm.cjs <script|module> <file>
//
// Both runtimes wrap a plain .js file in a CommonJS function (and Bun runs it
// through its own transpiler first), so `node test.js` is never a global
// Script. vm.runInThisContext is: the engine itself parses the source.
'use strict';
const vm = require('vm');
const fs = require('fs');
const { pathToFileURL } = require('url');
const wt = require('worker_threads');

const [mode, file] = process.argv.slice(2);
const isBun = typeof Bun !== 'undefined';
const nodeSetTimeout = setTimeout;

function report(e) {
  let name = 'Error';
  let message = '';
  try {
    name = (e && e.constructor && e.constructor.name) || (e && e.name) || typeof e;
    message = e !== null && typeof e === 'object' ? e.message : e;
    // Bun's module loader reports parse errors with its own class.
    if (name === 'BuildMessage') name = 'SyntaxError';
    if (name === 'AggregateError' && isBun && mode === 'module' && e.errors &&
        e.errors[0] && e.errors[0].constructor.name === 'BuildMessage') {
      name = 'SyntaxError';
      message = e.errors[0].message;
    }
    message = String(message);
  } catch (_) { /* hostile error object */ }
  fs.writeSync(2, `Uncaught ${name}: ${message}\n`);
  process.exit(1);
}
process.on('uncaughtException', report);
process.on('unhandledRejection', () => {}); // not a failure in test262's terms

const dynamicImport = vm.constants && vm.constants.USE_MAIN_CONTEXT_DEFAULT_LOADER;
const run = (code, opts) => vm.runInThisContext(code, {
  filename: file, importModuleDynamically: dynamicImport, ...opts });

globalThis.print = function print(...args) {
  fs.writeSync(1, args.map(String).join(' ') + '\n');
};

const collect = () => {
  if (typeof Bun !== 'undefined') Bun.gc(true);
  else if (typeof gc === 'function') gc();
};

function undetectable() {
  if (isBun) return null;
  try {
    const v8 = require('v8');
    v8.setFlagsFromString('--allow-natives-syntax');
    const v = vm.runInThisContext('%GetUndetectable()');
    v8.setFlagsFromString('--no-allow-natives-syntax');
    return { value: v };
  } catch (_) { return null; }
}

// ---- $262.agent on worker_threads; both sides may block, so every message
// is pulled with receiveMessageOnPort instead of the event loop.
const WORKER = `
const { workerData: d, receiveMessageOnPort } = require('worker_threads');
const vm = require('vm');
const nap = new Int32Array(new SharedArrayBuffer(4));
process.on('unhandledRejection', () => {});
globalThis.$262 = { global: globalThis, gc() {}, agent: {
  receiveBroadcast(cb) {
    let m;
    while (!(m = receiveMessageOnPort(d.port))) Atomics.wait(nap, 0, 0, 1);
    Atomics.add(d.ctl, 1, 1);
    Atomics.notify(d.ctl, 1);
    cb(m.message.sab, m.message.id);
  },
  report(s) { d.report.postMessage(String(s)); },
  sleep(ms) { Atomics.wait(nap, 0, 0, ms); },
  monotonicNow() { return performance.timeOrigin + performance.now(); },
  leaving() {},
} };
Atomics.add(d.ctl, 0, 1);
Atomics.notify(d.ctl, 0);
vm.runInThisContext(d.src);
`;
function makeAgent() {
  const ctl = new Int32Array(new SharedArrayBuffer(8));
  const nap = new Int32Array(new SharedArrayBuffer(4));
  const agents = [];
  return {
    start(src) {
      const a = new wt.MessageChannel();
      const b = new wt.MessageChannel();
      const before = Atomics.load(ctl, 0);
      const w = new wt.Worker(WORKER, {
        eval: true,
        workerData: { src: String(src), ctl, port: a.port2, report: b.port2 },
        transferList: [a.port2, b.port2],
      });
      w.on('error', () => {});
      w.unref();
      agents.push({ send: a.port1, recv: b.port1 });
      Atomics.wait(ctl, 0, before, 5000);
    },
    broadcast(sab, id) {
      Atomics.store(ctl, 1, 0);
      for (const a of agents) a.send.postMessage({ sab, id });
      let n;
      while ((n = Atomics.load(ctl, 1)) < agents.length) {
        if (Atomics.wait(ctl, 1, n, 5000) === 'timed-out') break;
      }
    },
    getReport() {
      for (const a of agents) {
        const m = wt.receiveMessageOnPort(a.recv);
        if (m) return m.message;
      }
      return null;
    },
    sleep(ms) { Atomics.wait(nap, 0, 0, ms); },
    monotonicNow() { return performance.timeOrigin + performance.now(); },
    setTimeout: nodeSetTimeout,
  };
}

function makeHost(global, evalScript, html) {
  const host = {
    global,
    gc: collect,
    evalScript,
    detachArrayBuffer(buffer) { structuredClone(buffer, { transfer: [buffer] }); return null; },
    createRealm() {
      let ctx;
      const plain = vm.constants && vm.constants.DONT_CONTEXTIFY;
      ctx = vm.createContext(plain !== undefined ? plain : {});
      const realmGlobal = vm.runInContext('globalThis', ctx);
      const realm = makeHost(realmGlobal,
        (code) => vm.runInContext(String(code), ctx), html);
      Object.defineProperty(realmGlobal, '$262',
        { value: realm, writable: true, configurable: true, enumerable: false });
      Object.defineProperty(realmGlobal, 'print',
        { value: globalThis.print, writable: true, configurable: true, enumerable: false });
      return realm;
    },
  };
  // typeof, because an undetectable object compares equal to undefined.
  Object.defineProperty(host, 'IsHTMLDDA', { configurable: true, enumerable: true,
    get() {
      if (html === null) throw new Error('$262.IsHTMLDDA is not supported by this engine');
      return html.value;
    } });
  let agent;
  Object.defineProperty(host, 'agent', {
    configurable: true, enumerable: true,
    get() { return agent || (agent = makeAgent()); },
  });
  return host;
}

Object.defineProperty(globalThis, '$262', {
  value: makeHost(globalThis, (code) => run(String(code)), undetectable()),
  writable: true, configurable: true, enumerable: false,
});

// `global` and the other runtime globals are not the engine's; a script that
// enumerates its global object must not walk into them.
for (const k of Object.keys(globalThis)) {
  try { Object.defineProperty(globalThis, k, { enumerable: false }); } catch (_) { /* fixed */ }
}

if (mode === 'module') {
  import(pathToFileURL(file).href).catch(report);
} else {
  const source = fs.readFileSync(file, 'utf8');
  try { run(source); } catch (e) { report(e); }
}
