// The parts of ChakraCore's test shell that its language tests use, in ES5.
//   print, WScript.Echo      captured; compared with the .baseline file, or every line
//                            must say "pass" (as its own runner asks when there is none)
//   assert, testRunner       after test/UnitTestFramework (MIT), without error texts
(function () {
  var g = __ce.g, def = __ce.give, add = __ce.add, S = String, bad = [], framework = false;
  function thrown(fn) { try { fn(); } catch (e) { return [e]; } return null; }
  function isObject(v) { return v !== null && (typeof v === "object" || typeof v === "function") && v instanceof Object; }
  function show(v) { try { return S(v); } catch (e) { return "an object"; } }
  function text(e) { try { return e && e.name ? e.name + ": " + e.message : S(e); } catch (x) { return "an exception"; } }
  function note(m) { return m === undefined ? "" : " (" + show(m) + ")"; }

  def("WScript", {
    Echo: g.print,
    Platform: { OS: "linux", ARCH: "x64", BUILD_TYPE: "Release", BUILD_TYPE_STRING_VALUE: "Release", INTL_LIBRARY: "icu", LINK_TYPE: "static" },
    Arguments: ["summary"],
    SetTimeout: g.setTimeout,
    ClearTimeout: g.clearTimeout
  });
  def("CollectGarbage", function () {});

  // === true, or what is different. Compares the enumerable fields of objects.
  function compare(a, b) {
    var i, r, na = 0, nb = 0;
    if (a === b) return true;
    if (isObject(a)) {
      if (!isObject(b)) return "actual is not an object";
      for (i in a) { r = compare(a[i], b[i]); if (r !== true) return r; na++; }
      for (i in b) nb++;
      return na === nb || "actual has a different number of fields";
    }
    if (isObject(b)) return "actual is an object";
    if (a !== a && b !== b) return true;
    return "expected " + show(a) + ", got " + show(b);
  }
  function check(r, m) { if (r !== true) __ce.fail(r + note(m)); }
  def("assert", {
    strictEqual: function (a, b, m) { check(a === b || "expected " + show(a) + ", got " + show(b), m); },
    areEqual: function (a, b, m) { check(compare(a, b), m); },
    areNotEqual: function (a, b, m) { check(compare(a, b) !== true || "both are " + show(a), m); },
    areAlmostEqual: function (a, b, m) {
      check(typeof a === "number" && typeof b === "number"
        ? Math.abs(a - b) <= Math.max(Math.abs(a), Math.abs(b)) * 1.2e-15 || "expected about " + a + ", got " + b
        : compare(a, b), m);
    },
    isTrue: function (v, m) { check(compare(true, v), m); },
    isFalse: function (v, m) { check(compare(false, v), m); },
    isUndefined: function (v, m) { check(compare(undefined, v), m); },
    isNotUndefined: function (v, m) { check(v !== undefined || "got undefined", m); },
    throws: function (fn, type, m) {
      var t = thrown(fn);
      if (!t) check("expected " + (type ? "a " + type.name : "an error") + ", nothing was thrown", m);
      if (type !== undefined && !(isObject(t[0]) ? __ce.isA(t[0], type) : t[0] === type)) {
        check("expected a " + (type && type.name || show(type)) + ", got " + text(t[0]), m);
      }
    },
    doesNotThrow: function (fn, m) { var t = thrown(fn); if (t) check("threw " + text(t[0]), m); },
    fail: function (m) { __ce.fail("assert.fail" + note(m)); },
    matches: function (re, v, m) { check(re.test(v) || show(v) + " does not match " + S(re), m); }
  });
  def("helpers", {
    writeln: function () {
      var s = "";
      for (var i = 0; i < arguments.length; i++) s += show(arguments[i]);
      add(__ce.lines, s);
    },
    printObject: function (o) { for (var k in o) add(__ce.lines, k + ": " + show(o[k])); },
    isInBrowser: function () { return false; },
    isVersion10OrLater: true,
    isCompatVersion9: false,
    getFileAndLineInfo: function () { return ""; },
    getDummyObject: function (k) { var o = {}; o[k === undefined ? "dummy" : k] = "dummy"; return o; },
    withPropertyDeleted: function (o, k, fn) {
      var d = Object.getOwnPropertyDescriptor(o, k), t;
      delete o[k];
      t = thrown(fn);
      Object.defineProperty(o, k, d);
      if (t) throw t[0];
    }
  });
  function runTests(tests) {
    framework = true;
    for (var i in tests) {
      if (typeof tests[i] !== "object" || !tests[i]) continue;
      var t = thrown(function () { tests[i].body(); });
      if (t) add(bad, show(tests[i].name || i) + ": " + (t[0] instanceof __ce.Error ? t[0].message : text(t[0])));
    }
  }
  def("testRunner", { runTests: runTests, run: runTests });

  __ce.lateCheck = function () {
    var i, out, any = false;
    if (bad.length) {
      for (i = 1, out = bad[0]; i < bad.length && i < 20; i++) out += "\n" + bad[i];
      return bad.length > 20 ? out + "\n(" + bad.length + " failures)" : out;
    }
    if (framework || !__ce.wantPass) return null;
    for (i = 0; i < __ce.lines.length; i++) {
      out = __ce.lines[i];
      if (out === "" || out === "\r") continue;
      if (!/^\s*pass(?:ed)?[\s.!]*$/i.test(out)) return "printed '" + out + "' instead of pass";
      any = true;
    }
    return any ? null : "did not print pass";
  };
})();
