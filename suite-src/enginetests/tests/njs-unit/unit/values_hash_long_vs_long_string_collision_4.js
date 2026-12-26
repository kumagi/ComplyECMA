/*---
description: njs unit::values_hash_long_vs_long_string_collision_4
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((new Function('return 5' + '** 1'.repeat(2**13)))(), "5");
});

testCase(2, function () {
var a = (new Function('return [' + '1,'.repeat(2**13) + ']'))();a.push(5); checkEval([a[2**13 - 1], a[2**13]], "1,5");
});

testCase(3, function () {
var f = new Function('return 1;'); checkEval(f(), "1");
});

testCase(4, function () {
var sum = new Function('a', 'b', 'return a + b');checkEval(sum(2, 4), "6");
});

testCase(5, function () {
var sum = new Function('a, b', 'return a + b');checkEval(sum(2, 4), "6");
});

testCase(6, function () {
checkEval((new Function('a', 'return function(b) { return function(c) { return a + b + c; }; };'))(1)(2)(3), "6");
});

testCase(7, function () {
var sum = new Function('a, b', 'c', 'return a + b + c');checkEval(sum(2, 4, 4), "10");
});

testCase(8, function () {
checkEval((new Function({ toString() { return '...a'; }}, { toString() { return 'return a;' }}))(1,2,3), "1,2,3");
});

testCase(9, function () {
var x = 10; function foo() { var x = 20; return new Function('return x;'); }var f = foo(); checkEval(f(), "10");
});

testCase(10, function () {
var fn = (function() { return new Function('return this'); }).call({}), o = {}; checkEval(fn.call(o) == o && fn.bind(o).call(this) == o, "true");
});

testCase(11, function () {
checkEval((new Function('return this'))() === globalThis, "true");
});

testCase(12, function () {
var f = Function.call(this, 'return this.a');var r1 = f(); var a = 1; var r2 = f(); checkEval([r1,r2], ",1");
});

testCase(13, function () {
checkEval((new Function('a', 'return a')).length, "1");
});

testCase(14, function () {
checkEval((new Function('a','b', 'return a + b')).length, "2");
});

;__ce.end(undefined);
