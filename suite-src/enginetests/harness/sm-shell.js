// The js shell functions SpiderMonkey's tests expect, after Mozilla's own
// shell.js files have been loaded.
(function () {
  var def = __ce.def, g = __ce.g;
  def("evaluate", function (code) { return $262.evalScript(String(code)); });
  def("newGlobal", function () { return __ce.realm().global; });
  def("evalcx", function (code, w) {
    if (!w) w = g.newGlobal();
    return code === "" || code === "lazy" ? w : w.eval(code);
  });
  def("neuter", function (buffer) { $262.detachArrayBuffer(buffer); });
  def("sleep", function () {});
  def("elapsed", function () { return Date.now(); });
  def("dateNow", function () { return Date.now(); });
  def("parse", function (code) { Function(code); });
  def("syntaxParse", function (code) { Function(code); });
  def("compile", function (code) { Function(code); });
  try {  // DMDScript has no defineProperty
    Object.defineProperty(g, "objectEmulatingUndefined", { configurable: true,
      get: function () { var v = $262.IsHTMLDDA; return function () { return v; }; } });
  } catch (e) {}
  // Compare classes, not message texts.
  if (typeof g.assertErrorMessage === "function") {
    g.assertErrorMessage = function (f, ctor) {
      try { f(); } catch (e) {
        if (e instanceof ctor) return;
        __ce.fail("expected " + ctor.name + ", got " + e);
      }
      __ce.fail("expected " + ctor.name + ", no exception thrown");
    };
  }
})();
