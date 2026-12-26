// describe/test/expect for the tests of LibJS (Ladybird, BSD-2-Clause), written
// after its Tests/LibJS/Runtime/test-common.js in ES5 so that old engines get past
// it. Differences: the text of error messages is not compared, and a test marked
// xfail (LibJS itself fails it) runs without being counted.
(function () {
  var g = __ce.g, def = __ce.give, add = __ce.add, S = String;
  var bad = [], suite = "", waiting = 0;
  var gopd = Object.getOwnPropertyDescriptor, hasReflect = typeof Reflect === "object" && Reflect;
  var ownKeys = hasReflect ? Reflect.ownKeys : Object.getOwnPropertyNames || Object.keys;
  var isArray = Array.isArray, toStr = Object.prototype.toString;
  var geval = g["eval"] || Function("__c", "return eval(__c);");

  function Failed(message) { this.message = message; }
  function is(a, b) { return a === b ? a !== 0 || 1 / a === 1 / b : a !== a && b !== b; }
  function show(v) {
    try { return v === 0 && 1 / v < 0 ? "-0" : S(v); }
    catch (e) { return toStr.call(v); }
  }
  function describeError(e) {
    try { return e instanceof Failed ? e.message : e && e.name ? e.name + ": " + e.message : S(e); }
    catch (x) { return "an exception"; }
  }
  function equal(a, b) {
    var i;
    if (is(a, b)) return true;
    if (a === null || b === null) return false;
    if (isArray(a)) {
      if (!isArray(b) || a.length !== b.length) return false;
      for (i = 0; i < a.length; i++) if (!equal(a[i], b[i])) return false;
      return true;
    }
    if (typeof a !== "object" || typeof b !== "object") return false;
    var ka = ownKeys(a), kb = ownKeys(b);
    if (ka.length !== kb.length) return false;
    for (i = 0; i < ka.length; i++) if (!equal(a[ka[i]], b[ka[i]])) return false;
    return true;
  }
  function need(ok, text) { if (ok !== true) throw new Failed(text || "the expectation does not apply"); }
  function parses(source) {
    try { Function(source); return true; }
    catch (e) { if (e && e.name === "SyntaxError") return false; throw e; }
  }

  function Expector(target, inverted) {
    this.target = target;
    this.inverted = inverted;
    if (!inverted) this.not = new Expector(target, true);
  }
  var E = Expector.prototype;
  // A matcher returns null when it holds, otherwise what is wrong.
  function matcher(name, fn) {
    E[name] = function (a, b) {
      var wrong = fn.call(this, this.target, a, b, arguments.length);
      if (this.inverted ? wrong === null : wrong !== null) {
        throw new Failed(name + ": " + (this.inverted ? "did not expect _" + show(this.target) + "_" : wrong));
      }
    };
  }
  function simple(name, holds) {
    matcher(name, function (t, a, b, n) {
      return holds(t, a, b, n) ? null : (n ? "expected _" + show(a) + "_, " : "") + "got _" + show(t) + "_";
    });
  }
  simple("toBe", function (t, v) { return is(t, v); });
  simple("toEqual", equal);
  simple("toBeCloseTo", function (t, v, p) {
    need(typeof t === "number" && typeof v === "number", "toBeCloseTo: not a number");
    return Math.abs(t - v) < Math.pow(10, -(p === undefined ? 5 : p)) / 2;
  });
  simple("toHaveLength", function (t, n) { need(typeof t.length === "number"); return is(t.length, n); });
  simple("toHaveSize", function (t, n) { need(typeof t.size === "number"); return is(t.size, n); });
  simple("toBeDefined", function (t) { return t !== undefined; });
  simple("toBeUndefined", function (t) { return t === undefined; });
  simple("toBeNull", function (t) { return t === null; });
  simple("toBeNaN", function (t) { return isNaN(t); });
  simple("toBeTrue", function (t) { return t === true; });
  simple("toBeFalse", function (t) { return t === false; });
  simple("toBeInstanceOf", function (t, c) { return t instanceof c; });
  function ordered(t, v) {
    need((typeof t === "number" || typeof t === "bigint") && typeof t === typeof v, "cannot compare these types");
  }
  simple("toBeLessThan", function (t, v) { ordered(t, v); return t < v; });
  simple("toBeLessThanOrEqual", function (t, v) { ordered(t, v); return t <= v; });
  simple("toBeGreaterThan", function (t, v) { ordered(t, v); return t > v; });
  simple("toBeGreaterThanOrEqual", function (t, v) { ordered(t, v); return t >= v; });
  function contains(t, v, same) {
    var i;
    if (isArray(t) || typeof t === "string") {
      for (i = 0; i < t.length; i++) if (same(v, t[i])) return true;
      return false;
    }
    var it = t[Symbol.iterator](), r;
    while (!(r = it.next()).done) if (same(v, r.value)) return true;
    return false;
  }
  simple("toContain", function (t, v) { return contains(t, v, function (a, b) { return a === b; }); });
  simple("toContainEqual", function (t, v) { return contains(t, v, equal); });
  matcher("toHaveProperty", function (t, key, value) {
    var path = isArray(key) ? key : typeof key === "string" && key.indexOf(".") >= 0 ? key.split(".") : [key];
    for (var i = 0; i < path.length; i++) {
      if (t === undefined || t === null) return "no property " + show(path[i]);
      t = t[path[i]];
    }
    if (t === undefined) return "should not be undefined";
    return value === undefined || equal(t, value) ? null : "expected _" + show(value) + "_, got _" + show(t) + "_";
  });

  // Error texts differ between engines, so only the class counts.
  matcher("toThrow", function (f, want) {
    need(typeof f === "function", "toThrow: not a function");
    try { f(); }
    catch (e) {
      return typeof want !== "function" || __ce.isA(e, want) ? null : "threw " + describeError(e);
    }
    return "nothing was thrown";
  });
  matcher("toThrowWithMessage", function (f, want) {
    need(typeof f === "function", "toThrowWithMessage: not a function");
    try { f(); }
    catch (e) {
      return __ce.isA(e, want) ? null : "expected a " + want.name + ", got " + describeError(e);
    }
    return "expected a " + want.name + ", nothing was thrown";
  });
  matcher("toEval", function (source) {
    need(typeof source === "string", "toEval: not a string");
    return parses(source) ? null : "does not parse";
  });
  matcher("toEvalTo", function (source, value) {
    need(typeof source === "string", "toEvalTo: not a string");
    var r = geval(source);
    return equal(value, r) ? null : "expected _" + show(value) + "_, got _" + show(r) + "_";
  });

  function descriptor(t, key) {
    need(t !== undefined && t !== null, "no object");
    var d = gopd(t, key);
    need(d !== undefined, "no own property " + show(key));
    return d;
  }
  function attribute(name, field) {
    matcher(name, function (t, key) { return descriptor(t, key)[field] ? null : show(key) + " is not " + field; });
  }
  attribute("toHaveConfigurableProperty", "configurable");
  attribute("toHaveEnumerableProperty", "enumerable");
  attribute("toHaveWritableProperty", "writable");
  attribute("toHaveGetterProperty", "get");
  attribute("toHaveSetterProperty", "set");
  matcher("toHaveValueProperty", function (t, key, value) {
    var d = descriptor(t, key);
    return d.value !== undefined && (value === undefined || equal(value, d.value)) ? null : "got _" + show(d.value) + "_";
  });
  matcher("toBeIteratorResultWithValue", function (t, value) {
    return t.done === false && equal(value, t.value) ? null : "got done=" + show(t.done) + ", value=_" + show(t.value) + "_";
  });
  matcher("toBeIteratorResultDone", function (t) {
    return t.done === true && t.value === undefined ? null : "got done=" + show(t.done) + ", value=_" + show(t.value) + "_";
  });
  E.pass = function () {};
  E.fail = function (message) { if (!this.inverted) throw new Failed(S(message)); };

  function record(name, e) { add(bad, (suite ? suite + ": " : "") + name + ": " + describeError(e)); }
  def("expect", function (value) { return new Expector(value, false); });
  def("describe", function (name, body) {
    suite = S(name);
    try { body(); } catch (e) { record("setup", e); }
    suite = "";
  });
  function test(name, body) { try { body(); } catch (e) { record(S(name), e); } }
  test.skip = function () {};
  test.xfail = function (name, body) { try { body(); } catch (e) {} };
  test.xfailIf = function (condition, name, body) { (condition ? test.xfail : test)(name, body); };
  def("test", test);
  function asyncTest(name, body) {
    var p, where = suite;
    function failed(e) { waiting--; suite = where; record(S(name), e); suite = ""; }
    waiting++;
    try { p = body(); } catch (e) { failed(e); return; }
    if (p && typeof p.then === "function") p.then(function () { waiting--; }, failed); else waiting--;
  }
  asyncTest.skip = asyncTest.xfail = function () {};
  def("asyncTest", asyncTest);

  def("canParseSource", parses);
  def("detachArrayBuffer", function (b) { return $262.detachArrayBuffer(b); });
  def("gcYoung", function () {});
  def("toUTF8Bytes", function (text) {
    var t = encodeURIComponent(text), out = [];
    for (var i = 0; i < t.length; i++) {
      if (t.charAt(i) === "%") { add(out, parseInt(t.substr(i + 1, 2), 16)); i += 2; } else add(out, t.charCodeAt(i));
    }
    return new Uint8Array(out);
  });
  def("withinSameSecond", function (body) {
    for (var i = 0; i < 5; i++) {
      var s = Math.floor(Date.now() / 1000);
      body();
      if (Math.floor(Date.now() / 1000) === s) return;
    }
    throw new Failed("the second changed during every attempt");
  });

  __ce.lateCheck = function () {
    if (waiting > 0) add(bad, waiting + " asynchronous test(s) did not finish");
    if (!bad.length) return null;
    // A missing $262 hook only counts when nothing else is wrong.
    var real = [], i;
    for (i = 0; i < bad.length; i++) if (bad[i].indexOf("is not supported by this engine") < 0) add(real, bad[i]);
    if (!real.length) return bad[0];
    var out = real[0];
    for (i = 1; i < real.length && i < 20; i++) out += "\n" + real[i];
    return real.length > 20 ? out + "\n(" + real.length + " failures)" : out;
  };
})();
