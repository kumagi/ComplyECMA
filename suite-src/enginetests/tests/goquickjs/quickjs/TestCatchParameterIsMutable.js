/*---
description: go-quickjs TestCatchParameterIsMutable
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("try { throw 1 } catch (e) { e = 2; String(e) }"), "2");
});

testCase(1, function () {
checkEval((function () {
		  try { throw 1 } catch (e) { e = 2; return String(e) } })(), "2");
});

testCase(2, function () {
checkEval((function () {
		  try { throw 1 } catch (e) {
		    var f = function () { e = 3 }; f(); return String(e) } })(), "3");
});

testCase(3, function () {
checkEval((0, eval)("try { throw {e: 1} } catch ({e}) { e = 2; String(e) }"), "2");
});

testCase(4, function () {
let e = "outer"
		  try { throw "caught" } catch (e) { e = "inner" }
		  checkEval(e, "outer");
});

testCase(5, function () {
checkEval((function (e) {
		  try { throw "caught" } catch (e) { e = "inner" }
		  return e })("param"), "param");
});

;__ce.end(undefined);
