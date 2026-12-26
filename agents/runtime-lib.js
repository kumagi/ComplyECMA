// runtime-lib.js — generic $262 host runtime for ComplyECMA's custom eshost
// agents (CJS build of eshost v9). Installed into eshost/lib/.
//
// The returned source is ES5-safe. The global object is found via
// globalThis/self/top-level-this (quickjs-ng's qjs has this===undefined at
// top level, so `this` alone is not portable). The runtime contains exactly
// one `$SOURCE` token (inside `source: $SOURCE`); eshost's inception()
// replaces it with the JSON-quoted runtime source itself.
//
// opts.evalScript:
//   "indirect"    - $262.evalScript uses indirect eval (global scope). Correct
//                   semantics; engines that ban indirect eval at compile time
//                   (e.g. MuJS) must use "unsupported" instead.
//   "unsupported" - $262.evalScript throws; used when the engine cannot eval.
//
// opts.native: expression for an engine object that already offers some of the
//   $262 functions under the same names (Kiesel, __nova__). A complete native
//   $262 (Boa, JerryScript, Hermes) is found without it. Native functions
//   always win: they are the engine authors' own test262 hooks.
//
// `extra` is optional raw JS inserted after $262 is defined; it may set
// globalThis hooks such as __createRealm262 / __detachArrayBuffer.

'use strict';

function genericRuntime(extra, opts) {
  opts = opts || {};
  const native = opts.native || 'null';
  const evalScript = opts.evalScript === 'unsupported'
    ? 'function () { throw new Error("$262.evalScript is not supported by this engine"); }'
    : 'function (code) { return (1, eval)(code); }';
  return `
(function () {
  // No global of our own beyond print and $262: a test may enumerate the global object.
  var g = (function () {
    if (typeof globalThis !== "undefined") { return globalThis; }
    if (typeof self !== "undefined") { return self; }
    // Strict-mode-safe global probe: top-level this is undefined in strict
    // mode on some engines (e.g. MuJS), and indirect eval is banned there.
    // Function() always builds a sloppy function whose this is the global.
    try { var f = Function("return this")(); if (f) { return f; } } catch (e1) {}
    return undefined;
  })();
  if (typeof g.print !== "function") {
    if (typeof g.console !== "undefined" && typeof g.console.log === "function") {
      // bound now: a test may replace console, and $DONE still has to report
      var con = g.console, conLog = con.log;
      g.print = function () {
        var parts = [];
        for (var i = 0; i < arguments.length; i++) parts.push(String(arguments[i]));
        conLog.call(con, parts.join(" "));
      };
    } else {
      g.print = function () {};
    }
  }
  var nat = null;
  try { nat = ${native} || g["\\x24262"] || null; } catch (e2) {}
  var $262 = {
    global: g,
    gc: function () { if (typeof g.gc === "function") { g.gc(); } },
    evalScript: ${evalScript},
    detachArrayBuffer: function (b) {
      if (b && typeof b.transfer === "function") { b.transfer(); return; }
      if (typeof g.__detachArrayBuffer === "function") { g.__detachArrayBuffer(b); return; }
      throw new Error("$262.detachArrayBuffer is not supported by this engine");
    },
    createRealm: function () {
      if (typeof g.__createRealm262 === "function") {
        return g.__createRealm262(this.source);
      }
      throw new Error("$262.createRealm is not supported by this engine");
    },
    getGlobal: function (name) { return g[name]; },
    setGlobal: function (name, value) { g[name] = value; },
    agent: {
      monotonicNow: function () { return Date.now(); },
      start: function () { throw new Error("$262.agent.start is not supported by this engine"); },
      sleep: function () { throw new Error("$262.agent.sleep is not supported by this engine"); },
      broadcast: function () { throw new Error("$262.agent.broadcast is not supported by this engine"); },
      getReport: function () { throw new Error("$262.agent.getReport is not supported by this engine"); },
      getReportAsync: function () { throw new Error("$262.agent.getReportAsync is not supported by this engine"); },
      safeBroadcast: function () { throw new Error("$262.agent.safeBroadcast is not supported by this engine"); },
      safeBroadcastAsync: function () { throw new Error("$262.agent.safeBroadcastAsync is not supported by this engine"); },
      setTimeout: function () { throw new Error("$262.agent.setTimeout is not supported by this engine"); },
      tryYield: function () { throw new Error("$262.agent.tryYield is not supported by this engine"); },
      trySleep: function () { throw new Error("$262.agent.trySleep is not supported by this engine"); }
    },
    destroy: function () {},
    source: $SOURCE
  };
  if (nat) {
    var names = ["gc", "evalScript", "detachArrayBuffer", "createRealm", "agent", "IsHTMLDDA", "AbstractModuleSource"];
    for (var i = 0; i < names.length; i++) {
      var v;
      try { v = nat[names[i]]; } catch (e3) { v = undefined; }
      if (v !== undefined && v !== null) {
        if (names[i] === "IsHTMLDDA" || names[i] === "agent" || names[i] === "AbstractModuleSource") { $262[names[i]] = v; }
        else { $262[names[i]] = (function (f) { return function (a) { return f.call(nat, a); }; })(v); }
      }
    }
    try { if (nat.createIsHTMLDDA) { $262.IsHTMLDDA = nat.createIsHTMLDDA(); } } catch (e4) {}
    // createRealm() of Kiesel and Nova hands back the new realm's global object, not a
    // $262: install this runtime in that realm and return its $262.
    if (typeof nat.createRealm === "function") {
      $262.createRealm = function () {
        var r = nat.createRealm.call(nat);
        if (r && r.global === undefined && r.globalThis === r) {
          try { r.eval(this.source); } catch (e5) {}
          if (r.$262) { return r.$262; }
          return { global: r, evalScript: function (code) { return r.eval(code); } };
        }
        return r;
      };
    }
  }
  if (!("IsHTMLDDA" in $262)) {
    try {
      Object.defineProperty($262, "IsHTMLDDA", { configurable: true, enumerable: true,
        get: function () { throw new Error("$262.IsHTMLDDA is not supported by this engine"); },
        set: function (v) { Object.defineProperty($262, "IsHTMLDDA", { value: v, configurable: true, writable: true, enumerable: true }); } });
    } catch (e6) {}
  }
${extra || ""}
  try {
    Object.defineProperty(g, "$262", { value: $262, writable: true, enumerable: false, configurable: true });
  } catch (e7) {
    g.$262 = $262;
  }
})();
`;
}

module.exports = { genericRuntime };
