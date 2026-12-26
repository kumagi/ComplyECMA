// The helpers of ant's examples/spec (MIT), in ES5: test(name, actual, expected) etc.
(function () {
  var def = __ce.give, add = __ce.add, S = String, bad = [];
  function show(v) { try { return typeof v === "string" ? JSON.stringify(v) : S(v); } catch (e) { return "an object"; } }
  function wrong(name, want, got) { add(bad, S(name) + ": expected " + want + ", got " + got); }
  function test(name, got, want) { if (got !== want) wrong(name, show(want), show(got)); }
  def("test", test);
  def("testApprox", function (name, got, want, eps) {
    if (!(got === want || (got !== got && want !== want) || Math.abs(got - want) < (eps === undefined ? 1e-10 : eps))) wrong(name, show(want), show(got));
  });
  def("testThrows", function (name, fn) {
    var threw = false;
    try { fn(); } catch (e) { threw = true; }
    if (!threw) wrong(name, "an error", "none");
  });
  def("testDeep", function (name, got, want) {
    var a = JSON.stringify(got), b = JSON.stringify(want);
    if (a !== b) wrong(name, b, a);
  });
  def("summary", function () {});
  __ce.lateCheck = function () {
    if (!bad.length) return null;
    var out = bad[0];
    for (var i = 1; i < bad.length && i < 20; i++) out += "\n" + bad[i];
    return bad.length > 20 ? out + "\n(" + bad.length + " failures)" : out;
  };
})();
