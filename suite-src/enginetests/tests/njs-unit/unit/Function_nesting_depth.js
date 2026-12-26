/*---
description: njs unit::Function_nesting_depth
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(2, function () {
function f(a) {    if (a > 1)        return a * f(a - 1)
    return 1}checkEval(f(10), "3628800");
});

testCase(3, function () {
function f(a) { return (a > 1) ? a * f(a - 1) : 1 } checkEval(f(10), "3628800");
});

testCase(4, function () {
var g = function f(a) { return (a > 1) ? a * f(a - 1) : 1 };checkEval(g(10), "3628800");
});

testCase(5, function () {
checkEval((function f(a) { return (a > 1) ? a * f(a - 1) : 1 })(10), "3628800");
});

testCase(6, function () {
function f() { var x = 4; function g() { return x }; return g(); } checkEval(f(), "4");
});

testCase(7, function () {
function f(a) { function g(b) { return a + b } return g }var k = f('a'); checkEval(k('b'), "ab");
});

testCase(8, function () {
function f(a) { return function(b) { return a + b } }var k = f('a'); checkEval(k('b'), "ab");
});

testCase(9, function () {
function f(a) { return function(b) { return a + b } }var k = f('a'), m = f('b'); checkEval(k('c') + m('d'), "acbd");
});

testCase(10, function () {
function f(a) { return function(b) { return function(c) { return a + b + c } } }var g = f('a'), k = g('b'), m = g('c'); checkEval(k('d') + m('e'), "abdace");
});

testCase(11, function () {
function f(a) {function g() { return a }; return g; }var y = f(4); checkEval(y(), "4");
});

testCase(12, function () {
function f() { var x = 4; return function() { return x } }var y = f(); checkEval(y(), "4");
});

testCase(13, function () {
function f() { var x = 4;function g() { if (1) { return 2 + x; } }; return g }var y = f(); checkEval(y(), "6");
});

testCase(14, function () {
checkEval(evalText("var x; var y = 4;function f() { function h() { x = 3; return y; } }"), "undefined");
});

;__ce.end(undefined);
