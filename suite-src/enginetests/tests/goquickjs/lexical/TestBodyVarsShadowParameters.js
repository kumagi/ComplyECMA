/*---
description: go-quickjs TestBodyVarsShadowParameters
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function f(x, y = () => x) { var x = 2; return y() + "," + x } checkEval(f(1), "1,2");
});

testCase(1, function () {
function f(x, y = () => x) { var x; return x + "," + y() } checkEval(f(1), "1,1");
});

testCase(2, function () {
function f(x, g = () => x, s = v => x = v) { var x; var a = x; x = 5; s(9); return [a, x, g()].join() } checkEval(f(1), "1,5,9");
});

testCase(3, function () {
function f(x, s = v => x = v) { var x = 3; s(7); return x } checkEval(f(1), "3");
});

testCase(4, function () {
function f(x, g = () => x) { var x = 2; var h = () => x; x = 3; return g() + "," + h() } checkEval(f(1), "1,3");
});

testCase(5, function () {
function f(x, g = () => x, h = () => { x = 6 }) { var x = 2; h(); return g() + "," + x } checkEval(f(1), "6,2");
});

testCase(6, function () {
function f(a, b, c, g = () => a + b + c) { var a = 10, b = 20; return g() + "," + (a + b + c) } checkEval(f(1, 2, 3), "6,33");
});

testCase(7, function () {
function f(x, y = 5) { var x = x + y; return x } checkEval(f(1), "6");
});

testCase(8, function () {
function f({x}, g = () => x) { var x = 2; return g() + "," + x } checkEval(f({x: 1}), "1,2");
});

testCase(9, function () {
function f([x] = [4], g = () => x) { var x; return x + "," + g() } checkEval(f(), "4,4");
});

testCase(10, function () {
function f(g = () => r, ...r) { var r = 3; return g().length + "," + r } checkEval(f(undefined, 1, 2), "2,3");
});

testCase(11, function () {
function f(a, g = () => arguments) { var arguments; return (g() === arguments) + "," + arguments[0] } checkEval(f(7), "true,7");
});

testCase(12, function () {
function f(a, g = () => arguments) { var arguments = 5; return typeof g() + "," + arguments + "," + g()[0] } checkEval(f(7), "object,5,7");
});

testCase(13, function () {
function f(a = () => 1) { var arguments; return Math.max.apply(null, arguments) } checkEval(f(3, 9, 4), "9");
});

testCase(14, function () {
function f(x, g = () => x) { var x = 2; eval("x = 5"); return g() + "," + x } checkEval(f(1), "1,5");
});

testCase(15, function () {
function f(x, g = eval("() => x")) { var x = 2; return g() + "," + x } checkEval(f(1), "1,2");
});

testCase(16, function () {
function f(x, g = eval("(v) => x = v")) { var x = 2; g(8); return x } checkEval(f(1), "2");
});

testCase(17, function () {
function f(x, g = () => x) { function x() {} return typeof g() + "," + typeof x } checkEval(f(1), "number,function");
});

testCase(18, function () {
function f(x, g = () => x) { var x = 3; function x() {} return typeof g() + "," + typeof x } checkEval(f(1), "number,number");
});

testCase(19, function () {
function* f(x, g = () => x) { var x = 2; yield g(); x = 3; yield x + "," + g() } var it = f(1); checkEval(it.next().value + ";" + it.next().value, "1;3,1");
});

testCase(20, function () {
checkEval((function () { "use strict"; function f(x, g = () => x) { var x = 2; return g() + "," + x } return f(1) })(), "1,2");
});

testCase(21, function () {
var f = (x, g = () => x) => { var x = 2; return g() + "," + x }; checkEval(f(1), "1,2");
});

testCase(22, function () {
var o = { m(x, g = () => x) { var x = 2; return g() + "," + x } }; checkEval(o.m(1), "1,2");
});

testCase(23, function () {
function f(x, C = class { m() { return x } }) { var x = 2; return new C().m() + "," + x } checkEval(f(1), "1,2");
});

testCase(24, function () {
function f(x, g = () => x) { { var x = 2 } return g() + "," + x } checkEval(f(1), "1,2");
});

testCase(25, function () {
function f(x, g = () => x) { for (var x = 0; x < 3; x++); return g() + "," + x } checkEval(f(1), "1,3");
});

testCase(26, function () {
function f(x, g = () => x) { for (var x in {k: 1}); return g() + "," + x } checkEval(f(1), "1,k");
});

testCase(27, function () {
function f(x, g = () => x) { try { throw 4 } catch (x) { var x = 5 } return g() + "," + x } checkEval(f(1), "1,1");
});

testCase(28, function () {
var f = function n(x, g = () => n) { var n = 2; return typeof g() + "," + n }; checkEval(f(1), "function,2");
});

testCase(29, function () {
var f = function n(g = () => n) { var r = n; var n = 2; return typeof g() + "," + typeof r + "," + n }; checkEval(f(), "function,undefined,2");
});

testCase(30, function () {
var f = function n(a = 1) { var r = n; var n = 2; return typeof r + "," + n }; checkEval(f(), "undefined,2");
});

testCase(31, function () {
function f(x, g = () => x) { var x = 2 } checkEval(f.length, "1");
});

;__ce.end(undefined);
