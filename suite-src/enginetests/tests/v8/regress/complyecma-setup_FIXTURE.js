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

// V8 mjsunit assertions, also used by Rhino's jstests.
// ES5 port of test/mjsunit/mjsunit.js core semantics (BSD-3-Clause, V8).
// Error *messages* are never compared: ECMAScript specifies the class of an
// error and leaves its text to the engine.
(function () {
  var g = (typeof globalThis !== "undefined") ? globalThis
          : (function () { return this; })();

  function __fail(msg) { __ce.fail(msg || "Failure"); }
  function __str(v) {
    try {
      if (typeof v === "string") return '"' + v + '"';
      if (v && v.message) return String(v.name || "Error") + ": " + v.message;
      return String(v);
    } catch (e) { return "<unprintable>"; }
  }
  function __objectIs(a, b) { // SameValue (ES5 polyfill of Object.is)
    if (a === b) return a !== 0 || 1 / a === 1 / b;
    return a !== a && b !== b;
  }
  var __ObjectPrototypeToString = Object.prototype.toString;
  function __classOf(object) {
    var string = __ObjectPrototypeToString.call(object);
    return string.substring(8, string.length - 1);
  }
  function __valueOf(value) {
    switch (__classOf(value)) {
      case "Number": return Number.prototype.valueOf.call(value);
      case "String": return String.prototype.valueOf.call(value);
      case "Boolean": return Boolean.prototype.valueOf.call(value);
      case "Date": return Date.prototype.valueOf.call(value);
      default:
        if (typeof BigInt !== "undefined" && __classOf(value) === "BigInt")
          return BigInt.prototype.valueOf.call(value);
        return value;
    }
  }
  function __deepObjectEquals(a, b) {
    var aProps = Object.getOwnPropertyNames(a).sort();
    var bProps = Object.getOwnPropertyNames(b).sort();
    if (aProps.length !== bProps.length) return false;
    for (var i = 0; i < aProps.length; i++) {
      if (aProps[i] !== bProps[i]) return false;
      if (!__deepEquals(a[aProps[i]], b[bProps[i]])) return false;
    }
    return true;
  }
  function __deepEquals(a, b) {
    if (a === b) {
      if (a === 0) return (1 / a) === (1 / b);
      return true;
    }
    if (typeof a !== typeof b) return false;
    if (typeof a === "number") return isNaN(a) && isNaN(b);
    if (typeof a !== "object" && typeof a !== "function") return false;
    var objectClass = __classOf(a);
    if (objectClass !== __classOf(b)) return false;
    switch (objectClass) {
      case "RegExp":
        return RegExp.prototype.toString.call(a) ===
               RegExp.prototype.toString.call(b);
      case "Function":
        return false;
      case "Array":
        if (a.length !== b.length) return false;
        for (var i = 0; i < a.length; i++) {
          if ((i in a) !== (i in b)) return false;
          if (!__deepEquals(a[i], b[i])) return false;
        }
        return true;
      case "Int8Array": case "Uint8Array": case "Uint8ClampedArray":
      case "Int16Array": case "Uint16Array":
      case "Int32Array": case "Uint32Array":
      case "BigInt64Array": case "BigUint64Array":
        if (a.length !== b.length) return false;
        for (var j = 0; j < a.length; j++) if (a[j] !== b[j]) return false;
        return true;
      case "Float32Array": case "Float64Array":
        if (a.length !== b.length) return false;
        for (var k = 0; k < a.length; k++)
          if (!__deepEquals(a[k], b[k])) return false;
        return true;
      case "String": case "Number": case "BigInt": case "Boolean": case "Date":
        return __valueOf(a) === __valueOf(b);
    }
    return __deepObjectEquals(a, b);
  }
  function __pretty(value) {
    try { return JSON.stringify(value); } catch (e) { return __str(value); }
  }
  function __failEq(expected, found, name_opt) {
    var m = "Fail" + "ure";
    if (name_opt) m += " (" + name_opt + ")";
    m += ": expected <" + __pretty(expected) + "> found <" + __pretty(found) + ">";
    __fail(m);
  }
  function __failMsg(msg) { __fail(msg); }

  g.MjsUnitAssertionError = function MjsUnitAssertionError(message_func) {
    var m = typeof message_func === "function" ? message_func() : message_func;
    var e = new Error(m);
    e.name = "MjsUnitAssertionError";
    return e;
  };

  g.fail = function fail(expectedText, found, name_opt) { __failEq(expectedText, found, name_opt); };
  g.failWithMessage = function failWithMessage(message) { __failMsg(message); };
  g.formatFailureText = function (e, f, n) {
    var m = "Fail" + "ure"; if (n) m += " (" + n + ")";
    return m + ": expected <" + __pretty(e) + "> found <" + __pretty(f) + ">";
  };
  g.prettyPrinted = function (v) { return __pretty(v); };
  g.deepEquals = __deepEquals;

  g.assertSame = function (expected, found, name_opt) {
    if (__objectIs(expected, found)) return;
    __failEq(expected, found, name_opt);
  };
  g.assertNotSame = function (expected, found, name_opt) {
    if (!__objectIs(expected, found)) return;
    __fail("not same as " + __pretty(expected) + (name_opt ? " (" + name_opt + ")" : ""));
  };
  g.assertEquals = function (expected, found, name_opt) {
    if (!__deepEquals(found, expected)) __failEq(expected, found, name_opt);
  };
  g.assertNotEquals = function (expected, found, name_opt) {
    if (__deepEquals(found, expected))
      __fail("not equals to " + __pretty(expected) + (name_opt ? " (" + name_opt + ")" : ""));
  };
  g.assertEqualsDelta = function (expected, found, delta, name_opt) {
    if (Math.abs(expected - found) > delta) __failEq(expected + " +- " + delta, found, name_opt);
  };
  g.assertArrayEquals = function (expected, found, name_opt) {
    var start = name_opt ? name_opt + " - " : "";
    g.assertEquals(expected.length, found.length, start + "array length");
    if (expected.length === found.length)
      for (var i = 0; i < expected.length; ++i)
        g.assertEquals(expected[i], found[i], start + "array element at index " + i);
  };
  g.assertPropertiesEqual = function (expected, found, name_opt) {
    if (!__deepObjectEquals(expected, found)) __failEq(expected, found, name_opt);
  };
  g.assertToStringEquals = function (expected, found, name_opt) {
    if (expected !== String(found)) __failEq(expected, found, name_opt);
  };
  g.assertTrue = function (value, name_opt) { g.assertEquals(true, value, name_opt); };
  g.assertFalse = function (value, name_opt) { g.assertEquals(false, value, name_opt); };
  g.assertNull = function (value, name_opt) {
    if (value !== null) __failEq("null", value, name_opt);
  };
  g.assertNotNull = function (value, name_opt) {
    if (value === null) __fail("not null" + (name_opt ? " (" + name_opt + ")" : ""));
  };
  g.assertUndefined = function (value, name_opt) {
    if (value !== undefined) __failEq("undefined", value, name_opt);
  };
  g.assertUndef = g.assertUndefined;
  g.assertNotUndefined = function (value, name_opt) {
    if (value === undefined) __fail("not undefined" + (name_opt ? " (" + name_opt + ")" : ""));
  };

  function __executeCode(code) {
    if (typeof code === "function") return code();
    if (typeof code === "string") return eval(code);
    __failMsg("Given code is neither function nor string, but " + (typeof code) +
              ": <" + __pretty(code) + ">");
  }
  g.assertException = function (e, type_opt, cause_opt) {
    if (type_opt !== undefined) {
      if (typeof type_opt !== "function") __failMsg("assertException: bad type");
      if (!__ce.isA(e, type_opt)) g.assertInstanceof(e, type_opt);
    }
  };
  g.assertThrows = function (code, type_opt, cause_opt) {
    if (arguments.length > 1 && type_opt === undefined)
      __failMsg("invalid use of assertThrows, unknown type_opt given");
    if (type_opt !== undefined && typeof type_opt !== "function")
      __failMsg("invalid use of assertThrows, maybe you want assertThrowsEquals");
    try {
      __executeCode(code);
    } catch (e) {
      g.assertException(e, type_opt, cause_opt);
      return;
    }
    var msg = "Did not throw exception";
    if (type_opt !== undefined && type_opt.name !== undefined)
      msg += ", expected " + type_opt.name;
    __failMsg(msg);
  };
  g.assertThrowsEquals = function (fun, val) {
    try {
      fun();
    } catch (e) {
      g.assertSame(val, e);
      return;
    }
    __failMsg("Did not throw exception, expected " + __pretty(val));
  };
  g.assertThrowsAsync = function (promise, type_opt, cause_opt) {
    if (typeof promise === "function") promise = promise();
    return g.assertPromiseResult(
        promise,
        function (res) {
          __fail("promise was expected to reject");
        },
        function (e) { g.assertException(e, type_opt, cause_opt); });
  };
  g.assertDoesNotThrow = function (code, name_opt) {
    try {
      __executeCode(code);
    } catch (e) {
      if (e instanceof __ce.Error) throw e;
      __failMsg("threw an exception: " + (e && (e.message || e)));
    }
  };
  g.assertEarlyError = function (code) {
    try {
      new Function(code);
    } catch (e) {
      g.assertException(e, SyntaxError);
      return;
    }
    __failMsg("Did not throw exception while parsing");
  };
  g.assertDoesntParse = g.assertEarlyError;
  g.assertThrowsAtRuntime = function (code, type_opt) {
    var f = new Function(code);
    if (type_opt !== undefined) g.assertThrows(f, type_opt);
    else g.assertThrows(f);
  };
  g.assertInstanceof = function (obj, type) {
    if (!(obj instanceof type)) {
      var actualTypeName = null;
      try {
        var c = obj && Object.getPrototypeOf(obj).constructor;
        if (typeof c === "function") actualTypeName = c.name || String(c);
      } catch (e) {}
      __failMsg("Object <" + __pretty(obj) + "> is not an instance of <" +
                (type.name || type) + ">" +
                (actualTypeName ? " but of <" + actualTypeName + ">" : ""));
    }
  };
  g.assertUnreachable = function (name_opt) {
    __fail("unreachable" + (name_opt ? " - " + name_opt : ""));
  };
  g.assertContains = function (sub, value, name_opt) {
    if (value == null ? (sub != null) : String(value).indexOf(sub) == -1)
      __failEq("contains '" + String(sub) + "'", value, name_opt);
  };
  g.assertNoMatch = function (regexp, str, name_opt) {
    if (!(regexp instanceof RegExp)) regexp = new RegExp(regexp);
    if (str.match(regexp))
      __fail("should not match '" + regexp + "'" + (name_opt ? " (" + name_opt + ")" : ""));
  };
  g.assertMatches = function (regexp, str, name_opt) {
    if (!(regexp instanceof RegExp)) regexp = new RegExp(regexp);
    if (!str.match(regexp))
      __failEq("should match '" + regexp + "'", str, name_opt);
  };
  g.assertMatch = g.assertMatches;
  g.assertMatchAt = function (regexp, str, name_opt) {
    if (!(regexp instanceof RegExp)) regexp = new RegExp(regexp);
    if (!regexp.test(str))
      __failEq("should match '" + regexp + "'", str, name_opt);
  };
  g.assertPrototypeOf = function (obj, proto, name_opt) {
    if (Object.getPrototypeOf(obj) !== proto)
      __fail("prototype mismatch" + (name_opt ? " (" + name_opt + ")" : ""));
  };

  function __concatenateErrors(stack, exception) {
    if (!exception.stack) exception = new Error(exception);
    if (typeof exception.stack !== "string") return exception;
    exception.stack = stack + "\n\n" + exception.stack;
    return exception;
  }
  g.assertPromiseResult = function (promise, success, failcb) {
    function note(e) {
      var m = "in promise: " + (e && e.message || String(e));
      __ce.fails[__ce.fails.length] = m;
    }
    return promise.then(
      function (v) { try { if (success) success(v); } catch (e) { note(e); } },
      function (v) {
        try { if (failcb === undefined) throw v; failcb(v); } catch (e) { note(e); }
      });
  };
  // V8's testAsync: the number of assertions that must have run by the end.
  var pending = [];
  g.testAsync = function (test, name) {
    var t = { want: -1, got: 0, name: name || "" };
    __ce.add(pending, t);
    test({
      plan: function (n) { t.want = n; },
      equals: function (a, b, n) { t.got++; g.assertEquals(a, b, n); },
      unreachable: function () { __fail("unreachable in " + t.name); },
      unexpectedRejection: function (d) {
        return function (e) { __fail("unexpected rejection " + (d || "") + ": " + __str(e)); };
      },
      throwsAsync: function (p, type) {
        if (typeof p === "function") p = p();
        return p.then(function () { __fail("promise was expected to reject"); },
          function (e) { t.got++; g.assertException(e, type); });
      },
      drainMicrotasks: function () { __ce.fail("drainMicrotasks needs V8 natives"); }
    });
  };
  __ce.lateCheck = function () {
    for (var i = 0; i < pending.length; i++) {
      if (pending[i].want !== pending[i].got) {
        return "expected " + pending[i].want + " async assertions, saw " + pending[i].got;
      }
    }
    return null;
  };

  g.assertIteratorResult = function (iter, value, done, msg) {
    var r = iter.next();
    if (!__objectIs(r.value, value) || r.done !== done)
      __fail((msg ? msg + ": " : "") + "iteratorResult failed: " + __pretty(r));
  };
  g.assertIteratorDone = function (iter, msg) {
    var r = iter.next();
    if (r.done !== true)
      __fail((msg ? msg + ": " : "") + "expected done, got " + __pretty(r));
  };
  g.assertIteratorNext = function (iter, expected, msg) {
    var r = iter.next();
    if (expected === undefined ? r.done : (!r.done && __objectIs(r.value, expected))) return;
    __fail((msg ? msg + ": " : "") + "iteratorNext failed: " + __pretty(r));
  };

  // d8 facilities that map onto test262's host object.
  __ce.def("load", function () {});
  g.d8 = { file: { execute: function () {} } };  // helpers are pre-included
  var realms = [];
  function realm(i) {
    if (!realms.length) realms[0] = { global: g, evalScript: function (s) { return $262.evalScript(s); } };
    return realms[i];
  }
  g.Realm = {
    create: function () { realm(0); __ce.add(realms, __ce.realm()); share(realms.length - 1); return realms.length - 1; },
    createAllowCrossRealmAccess: function () { return g.Realm.create(); },
    global: function (i) { return realm(i).global; },
    eval: function (i, s) { return realm(i).evalScript(String(s)); },
    current: function () { return 0; },
    owner: function (o) {
      realm(0);
      for (var i = 0; i < realms.length; i++) if (o instanceof realms[i].global.Object) return i;
    },
    dispose: function () {},
    shared: undefined
  };
  function share(i) {
    var R = { current: function () { return i; }, global: g.Realm.global, eval: g.Realm.eval };
    // not `get shared()` in the literal: V7 cannot parse that, and so failed every test
    Object.defineProperty(R, "shared", { enumerable: true, configurable: true,
      get: function () { return g.Realm.shared; }, set: function (v) { g.Realm.shared = v; } });
    Object.defineProperty(realms[i].global, "Realm", { configurable: true, value: R });
  }
})();

globalThis.__ceShared = __ce;
