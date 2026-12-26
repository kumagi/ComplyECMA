// The error class every assertion failure is reported with.
function Test262Error(message) { this.message = message || ""; }
Test262Error.prototype.toString = function () { return "Test262Error: " + this.message; };

// host.js — first include of every enginetests file. It gives all engines the
// same shell, so a result says something about the language and not about the
// command line the test was written for. ES5 syntax throughout: the oldest
// engines here must get past it to reach the test.
//
//   print/console   captured, never written (output is not a failure)
//   setTimeout      virtual clock, run by __ceEnd after the microtasks settle
//   gc & JIT knobs  accepted and ignored
//   realms, scripts forwarded to test262's $262 host object
var __ce = (function () {
  var g = typeof globalThis !== "undefined" ? globalThis : Function("return this")();
  // Module tests: an imported setup file already did this, before the
  // test's own dependencies were evaluated.
  if (g.__ceShared) return g.__ceShared;
  var ce = { g: g, lines: [], fails: [], timers: [], now: 0, seq: 0 };
  ce.nativePrint = g.print;
  // A module test's setup file runs before the adapter defines print, so an
  // engine without a global print (Kiesel, LLRT) needs console.log for $DONE.
  if (typeof ce.nativePrint !== "function" && typeof g.console !== "undefined" && typeof g.console.log === "function") {
    var con = g.console, conLog = con.log;
    ce.nativePrint = function () {
      var line = "";
      for (var i = 0; i < arguments.length; i++) line += (i ? " " : "") + String(arguments[i]);
      conLog.call(con, line);
    };
  }
  ce.Error = Test262Error;
  // Keep pristine copies: tests patch these on purpose.
  var Str = String, Obj = Object, P = typeof Promise === "function" ? Promise : null;
  var then = P && P.prototype.then, call = Function.prototype.call;
  var dp = Object.defineProperty, apply = Function.prototype.apply;
  var sIndexOf = Str.prototype.indexOf, sSlice = Str.prototype.slice, sCode = Str.prototype.charCodeAt;
  // Tests redefine Array.prototype indices, String.prototype methods and
  // RegExp internals on purpose, so the harness's own bookkeeping uses only
  // defineProperty, the copies above and no regular expressions.
  // DMDScript has no defineProperty; that of Micro QuickJS and js_interpreter loses array elements.
  var defines = false;
  try { var probe = []; dp(probe, 0, { value: 1, writable: true, enumerable: true, configurable: true }); defines = probe[0] === 1; } catch (e6) {}
  function add(arr, v) {
    var n = arr.length;
    if (defines) dp(arr, n, { value: v, writable: true, enumerable: true, configurable: true });
    else arr[n] = v;
    if (arr.length === n) arr.length = n + 1;  // muJS does not grow it
  }
  // Dart's js_interpreter has no Function.prototype.call.call.
  var indirect = false;
  try { indirect = call.call(sSlice, "abc", 1) === "bc"; } catch (e0) {}
  function find(s, sub, from) { return indirect ? call.call(sIndexOf, s, sub, from || 0) : s.indexOf(sub, from || 0); }
  function cut(s, a, b) {
    if (!indirect) return b === undefined ? s.slice(a) : s.slice(a, b);
    return b === undefined ? call.call(sSlice, s, a) : call.call(sSlice, s, a, b);
  }
  function swap(s, from, to) {
    var out = "", i = 0, j;
    while ((j = find(s, from, i)) >= 0) { out += cut(s, i, j) + to; i = j + from.length; }
    return out + cut(s, i);
  }
  function runTimer(t) { if (indirect) call.call(apply, t.fn, undefined, t.args); else t.fn.apply(undefined, t.args); }
  function trimEnd(s) {
    var n = s.length, c;
    while (n > 0) {
      c = indirect ? call.call(sCode, Obj(s), n - 1) : s.charCodeAt(n - 1);
      if (!(c === 32 || (c >= 9 && c <= 13) || c === 160 || c === 0x1680 || (c >= 0x2000 && c <= 0x200a) ||
          c === 0x2028 || c === 0x2029 || c === 0x202f || c === 0x205f || c === 0x3000 || c === 0xfeff)) break;
      n--;
    }
    return cut(s, 0, n);
  }
  function lines(s) {
    var out = [], i = 0, j;
    while ((j = find(s, "\n", i)) >= 0) { add(out, cut(s, i, j)); i = j + 1; }
    add(out, cut(s, i));
    return out;
  }
  ce.add = add;
  ce.def = function (name, value) {
    try { dp(g, name, { value: value, writable: true, enumerable: false, configurable: true }); }
    catch (e1) { g[name] = value; }
    // sval and LightJS look global names up somewhere else than in the global object.
    if (name === "print" && typeof print !== "undefined" && print !== value) print = value;
    if (name === "console" && typeof console !== "undefined" && console !== value) console = value;
  };
  var def = ce.def;
  // The same for a helper that the test may bring itself: its functions are hoisted, so
  // they are there already.
  ce.give = function (name, value) {
    if (typeof g[name] !== "function") def(name, value);
  };
  function capture() {
    var s = "";
    for (var i = 0; i < arguments.length; i++) s += (i ? " " : "") + Str(arguments[i]);
    add(ce.lines, s);
  }
  function nothing() {}
  def("print", capture);
  var names = ["log", "info", "warn", "error", "debug", "trace", "assert", "time", "timeEnd", "dir"];
  var con = {};
  for (var i = 0; i < names.length; i++) con[names[i]] = nothing;
  con.log = capture;
  def("console", con);

  names = ["gc", "minorgc", "gczeal", "schedulegc", "gcslice", "startgc", "abortgc",
    "selectforgc", "verifyprebarriers", "verifypostbarriers", "gcPreserveCode",
    "validategc", "fullcompartmentchecks", "relazifyFunctions", "setLazyParsingDisabled",
    "setDiscardSource", "setJitCompilerOption", "setCachingEnabled", "setIonCheckGraphCoherency",
    "enableSPSProfiling", "enableSPSProfilingWithSlowAssertions", "disableSPSProfiling",
    "enableSingleStepProfiling", "disableSingleStepProfiling", "enableOsiPointRegisterChecks",
    "enableTrackAllocations", "disableTrackAllocations", "assertJitStackInvariants",
    "enableShellObjectMetadataCallback", "mjitChunkLimit", "timeout", "expectExitCode", "bailout"];
  for (i = 0; i < names.length; i++) def(names[i], nothing);
  def("getJitCompilerOptions", function () { return {}; });
  def("inJit", function () { return true; });  // loops wait for these to turn true
  def("inIon", function () { return true; });

  ce.fail = function (message) {
    var e = new ce.Error(message);
    add(ce.fails, message);
    throw e;
  };

  def("setTimeout", function (fn, ms) {
    var args = [];
    for (var i = 2; i < arguments.length; i++) add(args, arguments[i]);
    add(ce.timers, { id: ++ce.seq, at: ce.now + (ms > 0 ? +ms : 0), fn: fn, args: args });
    return ce.seq;
  });
  def("clearTimeout", function (id) {
    for (var i = 0; i < ce.timers.length; i++) if (ce.timers[i].id === id) ce.timers[i].fn = null;
  });
  function nextTimer() {
    var best = -1;
    for (var i = 0; i < ce.timers.length; i++) {
      if (ce.timers[i].fn && (best < 0 || ce.timers[i].at < ce.timers[best].at)) best = i;
    }
    if (best < 0) return null;
    var t = ce.timers[best], rest = [];
    for (i = 0; i < ce.timers.length; i++) if (i !== best) add(rest, ce.timers[i]);
    ce.timers = rest;
    ce.now = t.at;
    return t;
  }

  function realm() {
    var r = $262.createRealm(), w = r.global;
    var put = function (k, v) {
      try { dp(w, k, { value: v, writable: true, enumerable: false, configurable: true }); }
      catch (e3) { try { w[k] = v; } catch (e4) {} }
    };
    put("print", capture);
    put("gc", nothing);
    put("evaluate", function (code) { return r.evalScript(Str(code)); });
    if (g.assertEq) put("assertEq", g.assertEq);
    return r;
  }
  ce.realm = realm;

  // ECMAScript does not say what running out of stack throws. V8 and JSC use
  // RangeError, SpiderMonkey and QuickJS their own InternalError.
  ce.isA = function (e, type) {
    return e instanceof type || (type === RangeError && !!e && e.name === "InternalError");
  };

  // Ends the test: turns recorded failures into one thrown/reported error.
  // `done` is $DONE for async tests.
  ce.check = function (expected) {
    if (expected !== undefined) {
      var norm = function (s) { return trimEnd(swap(s, "\r", "")); };
      var all = "";
      for (var k = 0; k < ce.lines.length; k++) all += (k ? "\n" : "") + ce.lines[k];
      var got = swap(norm(all), "InternalError", "RangeError"), want = norm(Str(expected));
      if (got !== want) {
        var a = lines(got), b = lines(want), i = 0;
        while (i < b.length && a[i] === b[i]) i++;
        return "output differs at line " + (i + 1) + ": expected " + (i < b.length ? "'" + b[i] + "'" : "end of output") +
          ", got " + (i < a.length ? "'" + a[i] + "'" : "end of output");
      }
    } else {
      for (var j = 0; j < ce.lines.length; j++) {
        if (find(ce.lines[j], " FAILED! ") >= 0) return ce.lines[j];
      }
      if (typeof gTestcases === "object" && gTestcases) {
        for (j = 0; j < gTestcases.length; j++) {
          if (gTestcases[j] && gTestcases[j].passed === false) {
            return Str(gTestcases[j].description) + ": expected " + Str(gTestcases[j].expect) + ", got " + Str(gTestcases[j].actual);
          }
        }
      }
    }
    return ce.lateCheck ? ce.lateCheck() : null;
  };
  ce.end = function (expected, done) {
    if (!done) {
      // Synchronous tests still get their timers (none of them need jobs).
      for (var t; (t = nextTimer());) runTimer(t);
      var bad = ce.check(expected);
      if (bad) throw new ce.Error(bad);
      return;
    }
    var finish = function () {
      var bad = ce.fails.length ? ce.fails[0] : ce.check(expected);
      def("print", ce.nativePrint);
      done(bad ? new ce.Error(bad) : undefined);
    };
    if (!P) { finish(); return; }
    var idle = 0;
    // A promise whose `constructor` is undefined ignores patched species.
    var step = function () {
      if (idle++ > 60) {
        var t = nextTimer();
        if (!t) { finish(); return; }
        idle = 0;
        try { runTimer(t); }
        catch (e5) { add(ce.fails, "in timer: " + Str(e5 && e5.message || e5)); }
      }
      var p = new P(function (r) { r(); });
      dp(p, "constructor", { value: undefined });
      if (indirect) call.call(then, p, step); else p.then(step);
    };
    step();
  };
  return ce;
})();

// The assert.js of GraalJS's tests (UPL-1.0, Oracle), on top of host.js, and the
// two shell functions they use. Error texts are not compared. ES5 syntax.
(function () {
  var def = __ce.def, S = String;
  function text(v) { try { return S(v); } catch (e) { return "<unprintable>"; } }
  function isSame(a, b) { return a === b ? a !== 0 || 1 / a === 1 / b : a !== a && b !== b; }
  function same(expected, actual) {
    if (!isSame(expected, actual)) __ce.fail("not the same: expected [" + text(expected) + "], got [" + text(actual) + "]");
  }
  def("assertThrows", function (fn, type) {
    try { fn(); } catch (e) {
      if (type && !__ce.isA(e, type)) __ce.fail("expected " + type.name + ", got " + text(e));
      return;
    }
    __ce.fail("error expected for: " + text(fn));
  });
  def("assertEqual", function (expected, actual) {
    if (expected != actual) __ce.fail("not equal: expected [" + text(expected) + "], got [" + text(actual) + "]");
  });
  def("_isSame", isSame);
  def("assertSame", same);
  def("assertSameContent", function (expected, actual) {
    same(true, expected.length >= 0);
    same(expected.length, actual.length);
    for (var i = 0; i < expected.length; i++) same(expected[i], actual[i]);
  });
  def("assertTrue", function (v) { same(true, v); });
  def("assertFalse", function (v) { same(false, v); });
  def("fail", function (m) { __ce.fail("FAILED: " + text(m)); });
  def("Debug", { typedArrayDetachBuffer: function (b) { $262.detachArrayBuffer(b); } });
  def("TestV8", { setTimeout: function (o) { setTimeout(o.callback || o, o.delay || 0); } });
})();

globalThis.__ceShared = __ce;
