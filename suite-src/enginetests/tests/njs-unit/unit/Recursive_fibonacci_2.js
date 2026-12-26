/*---
description: njs unit::Recursive_fibonacci_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function f(a) { return a + 1 } var b = f(2); checkEval(b, "3");
});

testCase(1, function () {
var f = function(a) { a *= 2; return a }; checkEval(f(10), "20");
});

testCase(2, function () {
var f = function b(a) { a *= 2; return a }; checkEval(f(10), "20");
});

testCase(3, function () {
checkThrows("ReferenceError", function () {
var f = function b(a) { a *= 2; return a }; b(10)
});
});

testCase(4, function () {
var f; f = function(a) { a *= 2; return a }; checkEval(f(10), "20");
});

testCase(5, function () {
var f; f = function b(a) { a *= 2; return a }; checkEval(f(10), "20");
});

testCase(6, function () {
var a, f = a = function(a) { a *= 2; return a }; checkEval(f(10), "20");
});

testCase(7, function () {
var a, f = a = function(a) { a *= 2; return a }; checkEval(a(10), "20");
});

testCase(9, function () {
function a() { return { x:2} }; var b = a(); checkEval(b.x, "2");
});

testCase(10, function () {
var a = {}; function f(a) { return a + 1 } a.b = f(2); checkEval(a.b, "3");
});

testCase(11, function () {
checkEval((function(x) { return x + 1 })(2), "3");
});

testCase(12, function () {
checkEval((function(x) { return x + 1 }(2)), "3");
});

testCase(13, function () {
var a = function() { return 1 }(); checkEval(a, "1");
});

testCase(14, function () {
var a = (function() { return 1 })(); checkEval(a, "1");
});

;__ce.end(undefined);
