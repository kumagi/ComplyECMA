/*---
description: go-quickjs TestNodeQuirksLanguage
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(3, function () {
checkEval((0, eval)("try { new Function(\"'use strict'; f() &&= 1\"); \"parsed\" } catch (e) { e.name }"), "SyntaxError");
});

testCase(4, function () {
checkEval((0, eval)("try { new Function(\"[f()] = []\"); \"parsed\" } catch (e) { e.name }"), "SyntaxError");
});

testCase(7, function () {
checkEval((function (arguments) { { function arguments() {} } return typeof arguments; })(1), "number");
});

testCase(13, function () {
var o = {d: 0}; with (o) { for (var d = 5 in {k: 1}) ; } checkEval(o.d + " " + typeof d, "k undefined");
});

testCase(14, function () {
function g() { eval("for (var c = 3 in {}) ;"); return c } checkEval(g(), "3");
});

testCase(17, function () {
var o = {k: 0}; with (o) { var k = 6; } checkEval(o.k + " " + typeof k, "6 undefined");
});

testCase(18, function () {
function g() { eval("var e = (delete e, 7)"); return e } var e = 1; checkEval(g(), "7");
});

testCase(19, function () {
function g() { var c; with ({c: 0}) { for (var c = (log = typeof c, 4) in {}) ; } return log + " " + c } var log; checkEval(g(), "number undefined");
});

testCase(23, function () {
checkEval((function () { { let h = 1; { function h() {} } } return typeof h; })(), "undefined");
});

testCase(24, function () {
checkEval((function () { { async function h() {} { function h() {} } } return typeof h; })(), "undefined");
});

;__ce.end(undefined);
