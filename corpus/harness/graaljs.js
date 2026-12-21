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
