/*---
description: go-quickjs TestAnnexBBlockFunctionHoisting
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function () { let f = 1; { function f() {} } return f; })(), "1");
});

testCase(1, function () {
let g1 = 1; { function g1() {} } checkEval(g1, "1");
});

testCase(2, function () {
checkEval((function () { { function f() { return "inner"; } } var r = f(); function f() { return "outer"; } return r; })(), "inner");
});

testCase(3, function () {
checkEval((function () { try { throw 0; } catch (f) { { function f() {} } } return typeof f; })(), "function");
});

testCase(4, function () {
checkEval((function () { try { f; } catch (e) { var r = e.name; } try { throw {}; } catch ({ f }) { { function f() {} } } return r; })(), "ReferenceError");
});

testCase(5, function () {
try { throw 0; } catch (g2) { { function g2() {} } } checkEval(typeof g2, "function");
});

testCase(6, function () {
checkEval((function (f) { { function f() {} } return typeof f; })(1), "number");
});

testCase(7, function () {
checkEval((function (f) { eval("{ function f() {} }"); return typeof f; })(1), "function");
});

testCase(8, function () {
checkEval((function () { let f = 1; eval("{ function f() {} }"); return f; })(), "1");
});

testCase(9, function () {
checkEval((function () { eval("try { throw 0; } catch (f) { { function f() {} } }"); return typeof f; })(), "function");
});

testCase(10, function () {
checkEval((function () { let f = 1; try { eval("var f"); } catch (e) { return e.name; } })(), "SyntaxError");
});

testCase(11, function () {
checkEval((function () { { function arguments() {} } return typeof arguments; })(), "object");
});

testCase(12, function () {
checkEval((function (...a) { { function arguments() {} } return typeof arguments; })(), "object");
});

testCase(13, function () {
checkEval((function () { { function f() { return 1; } { function f() { return 2; } } } return f(); })(), "1");
});

testCase(14, function () {
checkEval((function () { { function f() { return 1; } if (true) function f() { return 2; } } return f(); })(), "1");
});

;__ce.end(undefined);
