/*---
description: njs unit::Recursive_fibonacci_4
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = { x: 1, f: function() { return this.x } }; checkEval((o.f)(), "1");
});

testCase(1, function () {
var o = { x: 1, f: function(a) { return this.x += a } };checkEval(o.f(5) +' '+ o.x, "6 6");
});

testCase(2, function () {
var f = function(a) { return 3 }; checkEval(f.call(), "3");
});

testCase(3, function () {
var f = function(a) { return this }; checkEval(f.call(5), "5");
});

testCase(4, function () {
var f = function(a, b) { return this + a }; checkEval(f.call(5, 1), "6");
});

testCase(5, function () {
var f = function(a, b) { return this + a + b };checkEval(f.call(5, 1, 2), "8");
});

testCase(6, function () {
var f = function(a) { return 3 }; checkEval(f.apply(), "3");
});

testCase(7, function () {
var f = function(a) { return this }; checkEval(f.apply(5), "5");
});

testCase(8, function () {
checkThrows("TypeError", function () {
var f = function(a) { return this + a }; f.apply(5, 1)
});
});

testCase(9, function () {
var f = function(a, b) { return this + a + b };checkEval(f.apply(5, [1, 2]), "8");
});

testCase(10, function () {
var f = function(a, b) { return this + a + b };checkEval(f.apply(5, [1, 2], 3), "8");
});

testCase(11, function () {
var f = function(a, b) { return this + a + b };checkEval(f.apply(5, {'length':2, '0':1, '1':2}), "8");
});

testCase(12, function () {
var f = function(a, b) { return this + a + b };checkEval(f.apply(5, {'length':2, '0':1, '1':2, '2':3}), "8");
});

testCase(13, function () {
var f = function(a, b, c) { return this + a + b + c};checkEval(f.apply("a", {'length':2, '0':1, '1':2, '2':3}), "a12undefined");
});

testCase(14, function () {
var f = function(a, b) { return this + a + b };checkEval(f.apply(5, {'length':3, '0':1, '1':2, '2':3}), "8");
});

;__ce.end(undefined);
