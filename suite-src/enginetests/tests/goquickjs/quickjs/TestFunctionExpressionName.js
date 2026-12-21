/*---
description: go-quickjs TestFunctionExpressionName
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var f = function g() { return typeof (() => g)() }; checkEval(f(), "function");
});

testCase(1, function () {
var f = function g() { return typeof (function () { return g })() }; checkEval(f(), "function");
});

testCase(2, function () {
var f = function g() { return eval("typeof g") }; checkEval(f(), "function");
});

testCase(3, function () {
checkEval((0, eval)("var f = function g() { \"use strict\"; g = 1 }\n\t\t  try { f() } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(4, function () {
checkEval((0, eval)("var f = function g() { \"use strict\"; return (() => { g = 1 })() }\n\t\t  try { f() } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(5, function () {
checkEval((0, eval)("var f = function g() { \"use strict\"; return eval(\"g = 1\") }\n\t\t  try { f() } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(6, function () {
var f = function g() { g = 1; return typeof g }; checkEval(f(), "function");
});

testCase(7, function () {
var f = function g() { return (() => { g = 1; return typeof g })() }; checkEval(f(), "function");
});

testCase(8, function () {
var f = function g(g) { return g }; checkEval(String(f(5)), "5");
});

testCase(9, function () {
var f = function g() { var g = 1; return g }; checkEval(String(f()), "1");
});

testCase(10, function () {
var f = function n() { let n = "inside"; return n }; checkEval(f(), "inside");
});

testCase(11, function () {
var f = function n() { let n = "inside"; return (() => n)() }; checkEval(f(), "inside");
});

;__ce.end(undefined);
