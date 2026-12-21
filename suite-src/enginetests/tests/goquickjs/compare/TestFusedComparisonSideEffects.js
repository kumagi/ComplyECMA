/*---
description: go-quickjs TestFusedComparisonSideEffects
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var log = []
		  var a = {valueOf() { log.push("a"); return 1 }}
		  var b = {valueOf() { log.push("b"); return 2 }}
		  if (a < b) log.push("then")
		  checkEval(log.join(), "a,b,then");
});

testCase(1, function () {
var log = []
		  var a = {valueOf() { log.push("a"); return 2 }}
		  var b = {valueOf() { log.push("b"); return 1 }}
		  if (a <= b) log.push("then"); else log.push("else")
		  checkEval(log.join(), "a,b,else");
});

testCase(2, function () {
var d = new Date(0); checkEval((d < new Date(1)), "true");
});

testCase(3, function () {
checkEval((0, eval)("try { if ({valueOf() { throw new RangeError() }} < 1) ; }\n\t\t  catch (e) { e.constructor.name }"), "RangeError");
});

testCase(4, function () {
checkEval((0, eval)("try { while ({valueOf() { throw new RangeError() }} > 1) ; }\n\t\t  catch (e) { e.constructor.name }"), "RangeError");
});

testCase(5, function () {
checkEval((0, eval)("try { for (; 1 < {valueOf() { throw new RangeError() }};) ; }\n\t\t  catch (e) { e.constructor.name }"), "RangeError");
});

testCase(6, function () {
checkEval((0, eval)("try { var x = ({valueOf() { throw new RangeError() }} == 1) ? 1 : 2 }\n\t\t  catch (e) { e.constructor.name }"), "RangeError");
});

testCase(7, function () {
checkEval((0, eval)("try { if (1n < Symbol()) ; } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(8, function () {
var n = 0; for (var i = 0; i < 5; i++) n++; checkEval(n, "5");
});

testCase(9, function () {
var n = 0; for (var i = 5; i > 0; i--) n++; checkEval(n, "5");
});

testCase(10, function () {
var n = 0, i = 0; while (i !== 3) { i++; n += i } checkEval(n, "6");
});

testCase(11, function () {
var s = ""; for (var i = 0; "" + i !== "3"; i++) s += i; checkEval(s, "012");
});

testCase(12, function () {
var n = 0; for (var i = 0n; i < 4n; i++) n++; checkEval(n, "4");
});

;__ce.end(undefined);
