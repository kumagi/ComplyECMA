/*---
description: njs unit::Functions_5
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
var o = {a:1}; o.a()
});
});

testCase(1, function () {
checkEval((function(){})(), "undefined");
});

testCase(2, function () {
var q = 1; function x(a, b, c) { q = a } x(5); checkEval(q, "5");
});

testCase(3, function () {
function x(a) { while (a < 2) a++; return a + 1 } checkEval(x(1), "3"); 
});

testCase(5, function () {
Function.prototype.toString = function () {return 'X'};checkEval(eval, "X");
});

testCase(6, function () {
var o = {f:function(x){ return x**2}}; checkEval(o.f
(2), "4");
});

testCase(7, function () {
var o = {f:function(x){ return x**2}}; checkEval(o
.f
(2), "4");
});

testCase(8, function () {
var o = {f:function(x){ return x**2}}; checkEval(o
.
f
(2), "4");
});

testCase(9, function () {
function f(x){ return x**2}; checkEval([f(2)
, f
(2),
f
(
2),
f
(
2
)], "4,4,4,4");
});

testCase(10, function () {
function f (x){ return x**2}; checkEval(f
(2), "4");
});

testCase(11, function () {
function f (x){ return x**2}; checkEval(f
(
2), "4");
});

testCase(12, function () {
function f (x){ return x**2}; checkEval(f
(
2
), "4");
});

testCase(13, function () {
function f (x){ return x**2}; checkEval(f
(2
), "4");
});

testCase(14, function () {
function f (x){ return x**2}; checkEval(f(2
), "4");
});

;__ce.end(undefined);
