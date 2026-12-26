// Small assertion objects that YantraJS, LebJS and PrimJS give their tests as host
// functions, written anew in ES5. As everywhere, the text of an error is not compared.
(function () {
  var def = __ce.give, S = String, isArray = Array.isArray;
  function is(a, b) { return a === b ? a !== 0 || 1 / a === 1 / b : a !== a && b !== b; }
  function show(v) {
    try { return v === 0 && 1 / v < 0 ? "-0" : typeof v === "string" ? JSON.stringify(v) : S(v); }
    catch (e) { return Object.prototype.toString.call(v); }
  }
  function differ(want, got, note) {
    __ce.fail("expected " + show(want) + ", got " + show(got) + (note ? " (" + S(note) + ")" : ""));
  }
  function thrown(fn) {
    try { fn(); } catch (e) { return [e]; }
    return null;
  }

  // YantraJS: assert(condition, message), assert.strictEqual(expected, actual)
  function assert(ok, note) { if (!ok) __ce.fail("assertion failed" + (note ? ": " + S(note) : "")); }
  assert.strictEqual = function (want, got, note) { if (want !== got && !(want !== want && got !== got)) differ(want, got, note); };
  assert.notStrictEqual = function (a, b, note) { if (a === b) __ce.fail("both are " + show(a) + (note ? ": " + S(note) : "")); };
  assert.equal = function (want, got, note) { if (want != got) differ(want, got, note); };
  assert.doubleEqual = function (want, got, note) {
    if (!is(want, got) && !(Math.abs(want - got) <= Math.abs(want) * 1e-9 + 1e-12)) differ(want, got, note);
  };
  assert.match = function (re, text) { if (!re.test(text)) __ce.fail(show(text) + " does not match " + S(re)); };
  assert.throws = function (fn) { if (!thrown(fn)) __ce.fail("expected an error, nothing was thrown"); };
  // a shell's own assert (JerryScript has one) lacks these methods; one the test declares stays
  if (typeof __ce.g.assert === "function" && S(__ce.g.assert).indexOf("[native code]") >= 0) __ce.def("assert", assert);
  def("assert", assert);
  def("Assert", assert);

  // LebJS: Test.expect(expected, received)
  function equal(a, b) {
    var i, ka, kb;
    if (is(a, b)) return true;
    if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return false;
    if (isArray(a) !== isArray(b) || Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) return false;
    if (isArray(a)) {
      if (a.length !== b.length) return false;
      for (i = 0; i < a.length; i++) if ((i in a) !== (i in b) || !equal(a[i], b[i])) return false;
      return true;
    }
    if (typeof a.valueOf === "function" && typeof b.valueOf === "function" && typeof a.valueOf() !== "object") return is(a.valueOf(), b.valueOf());
    ka = Object.getOwnPropertyNames(a);
    kb = Object.getOwnPropertyNames(b);
    if (ka.length !== kb.length) return false;
    for (i = 0; i < ka.length; i++) if (!Object.prototype.hasOwnProperty.call(b, ka[i]) || !equal(a[ka[i]], b[ka[i]])) return false;
    return true;
  }
  def("Test", {
    expect: function (want, got) { if (!is(want, got)) differ(want, got); },
    equals: equal,
    expectEqual: function (a, b) { if (!equal(a, b)) differ(a, b); },
    fail: function () { __ce.fail("Test.fail()"); },
    parse: function (source) { Function(source); },
    expectError: function (name, start, fn) {
      var t = thrown(fn), n;
      if (!t) __ce.fail("expected a " + name + ", nothing was thrown");
      n = t[0] && t[0].name === "InternalError" ? "RangeError" : t[0] && t[0].name;
      if (n !== name) __ce.fail("expected a " + name + ", got " + show(t[0]));
    }
  });
})();
// agents/shells.js edits this line
