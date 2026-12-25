'use strict';
// SpiderMonkey's js shell, with the settings Firefox ships (no --enable-* option).
const CliAgent = require('../cli-agent');
const { genericRuntime } = require('../runtime-lib');

class JSShell extends CliAgent {
  flags({ module }) { return module ? ['-m'] : []; }

  // "<file>:<line>:<column> TypeError: message", or "uncaught exception: <value>"
  parseError(stderr, stdout) {
    return super.parseError((stderr || '').replace(/^\S+:\d+:\d+ /, '')
      .replace(/^uncaught exception: /, ''), stdout);
  }
}

// $262.agent on top of the shell's evalInWorker and its one-buffer mailbox. `c` is the
// control block: [0] odd while a broadcast is on offer, [1] its id, [2] receivers,
// [3] workers running, [4] lock of the reports, [5] number of reports, [6] free cell, [7] never woken.
// A worker of the shell ends with its script, so stay() keeps it until leaving() for what is
// still to come from Atomics.waitAsync.
const WORKER = `
  var $262 = { agent: (function () {
    var A = Atomics, c = new Int32Array(getSharedArrayBuffer()), now = Date.now;
    var load = A.load, wait = A.wait, add = A.add, store = A.store, swap = A.compareExchange;
    var mailbox = getSharedArrayBuffer, drain = drainJobQueue, left = false;
    add(c, 3, 1);
    return {
      receiveBroadcast: function (f) {
        var k;
        while (((k = load(c, 0)) & 1) === 0) {}
        var sab = mailbox(), id = load(c, 1);
        add(c, 2, 1);
        while (load(c, 0) === k) {}
        f(sab, id);
      },
      report: function (m) {
        m = "" + m;
        while (swap(c, 4, 0, 1) === 1) {}
        var i = c[6];
        c[i++] = m.length;
        for (var j = 0; j < m.length; j++) { c[i++] = m.charCodeAt(j); }
        c[6] = i;
        add(c, 5, 1);
        store(c, 4, 0);
      },
      sleep: function (ms) { wait(c, 7, 0, ms); },
      leaving: function () { left = true; },
      monotonicNow: function () { return now(); },
      stay: function () {
        for (var end = now() + 10000; !left && now() < end;) { wait(c, 7, 0, 1); drain(); }
      }
    };
  })() };`.replace(/\s+/g, ' ');

JSShell.runtime = genericRuntime(`
  if (g.ignoreUnhandledRejections) { g.ignoreUnhandledRejections(); }
  $262.evalScript = function (code) { return g.evaluate(code); };
  $262.createRealm = function () {
    var realm = g.newGlobal();
    realm.eval($262.source);
    realm.$262.source = $262.source;
    return realm.$262;
  };
  $262.IsHTMLDDA = g.createIsHTMLDDA();
  $262.AbstractModuleSource = g.getAbstractModuleSource();
  var A = Atomics, load = A.load, store = A.store, add = A.add, wait = A.wait;
  var post = g.setSharedArrayBuffer, spawn = g.evalInWorker, now = Date.now, later = g.setTimeout;
  // The shell's setTimeout ignores the delay, so that waiting for an Atomics.waitAsync spins forever.
  var cell = new Int32Array(new SharedArrayBuffer(4));
  g.setTimeout = function setTimeout(f, ms) {
    var due = now() + (+ms || 0);
    later(function poll() {
      if (now() >= due) { f(); return; }
      wait(cell, 0, 0, 1);
      later(poll, 0);
    }, 0);
  };
  var c = null, workers = 0, seen = 0, next = 10;
  var control = function () {
    if (!c) { c = new Int32Array(new SharedArrayBuffer(65536)); c[6] = next; }
    return c;
  };
  $262.agent = {
    start: function (code) {
      control();
      post(c.buffer);
      spawn(${JSON.stringify(WORKER)} + code + "\n;$262.agent.stay();");
      workers++;
      while (load(c, 3) < workers) {}
    },
    broadcast: function (sab, id) {
      control();
      post(sab);
      store(c, 1, id === undefined ? 0 : id);
      store(c, 2, 0);
      add(c, 0, 1);
      while (load(c, 2) < workers) {}
      add(c, 0, 1);
    },
    getReport: function () {
      control();
      if (load(c, 5) === seen) { return null; }
      var s = "", n = c[next++];
      while (n-- > 0) { s += String.fromCharCode(c[next++]); }
      seen++;
      return s;
    },
    sleep: function (ms) { control(); wait(c, 7, 0, ms); },
    monotonicNow: function () { return now(); },
    setTimeout: g.setTimeout
  };
`);

module.exports = JSShell;
