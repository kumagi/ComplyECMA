// For tests taken from go-quickjs's Go code, Lumen's Rust code and the scripts
// beside jillclimb's Rust tests, which compare the value of a script with a string. ES5 syntax.
//
//   checkEval(value, want)   String(value) must be want
//   evalText(code)           indirect eval
//   checkThrows(name, code)  code (a function, or text to evaluate) must throw it
//   checkAsync(read, want)   checkEval(read(), want) once all jobs have run
//   testCase(n, fn)          one of several scripts of the same upstream test
(function () {
  var S = String, late = [], bad = [], inCase = false;
  var def = __ce.def, add = __ce.add;
  // muJS has eval only as a direct call and refuses the name anywhere else
  var geval = Function("return this")()["eval"] || Function("__c", "return eval(__c);");
  function str(v) { return typeof v === "string" ? v : S(v); }
  function short(s) { return s.length > 300 ? s.substring(0, 300) + "..." : s; }
  function fail(m) { if (inCase) throw new __ce.Error(m); __ce.fail(m); }
  function same(got, want) {
    got = str(got);
    if (got !== want) fail("got '" + short(got) + "', expected '" + short(want) + "'");
  }
  function describe(e) {
    try { return e instanceof __ce.Error ? S(e.message) : e && e.name ? e.name + ": " + e.message : S(e); }
    catch (x) { return "an exception"; }
  }
  def("checkEval", same);
  def("evalText", function (code) { return geval(code); });
  def("checkThrows", function (name, code) {
    var threw = false, e;
    try { if (typeof code === "function") code(); else geval(code); } catch (x) { threw = true; e = x; }
    if (!threw) fail("expected a " + name + ", nothing was thrown");
    var n = e && e.name === "InternalError" ? "RangeError" : e && e.name;
    if (n !== name) fail("expected a " + name + ", got " + describe(e));
  });
  def("checkAsync", function (read, want) { add(late, [read, want]); });
  def("testCase", function (n, fn) {
    inCase = true;
    try { fn(); } catch (e) { add(bad, "case " + n + ": " + describe(e)); }
    inCase = false;
  });
  __ce.lateCheck = function () {
    for (var i = 0; i < late.length; i++) {
      var got = str(late[i][0]());
      if (got !== late[i][1]) return "got '" + short(got) + "', expected '" + short(late[i][1]) + "'";
    }
    if (!bad.length) return null;
    // A missing $262 hook only counts when nothing else is wrong.
    var real = [];
    for (i = 0; i < bad.length; i++) if (bad[i].indexOf("is not supported by this engine") < 0) add(real, bad[i]);
    if (!real.length) return bad[0];
    bad = real;
    var out = bad[0];
    for (i = 1; i < bad.length && i < 20; i++) out += "\n" + bad[i];
    return bad.length > 20 ? out + "\n(" + bad.length + " cases)" : out;
  };
})();
