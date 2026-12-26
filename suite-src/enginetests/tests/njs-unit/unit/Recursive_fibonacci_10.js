/*---
description: njs unit::Recursive_fibonacci_10
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var obj = {prop:'abc'}; var func = function(x) {     return this === obj && x === 1 && arguments[0] === 1            && arguments.length === 1 && this.prop === 'abc';};checkEval(Function.prototype.bind.call(func, obj, 1)(), "true");
});

testCase(1, function () {
function F(a, b) { this.a = a + b }var o = new F(1, 2);checkEval(o.a, "3");
});

testCase(2, function () {
function F(a, b) { this.a = a + b; return { a: 7 } }var o = new F(1, 2);checkEval(o.a, "7");
});

testCase(3, function () {
let a = 1;function f(x, y) { return x + ':' + y; }checkEval(f(a, a = 2), "1:2");
});

testCase(4, function () {
let a = 1, b = 4;function f(x, y) { return x + ':' + y; }checkEval(f(a = b, b = 2), "4:2");
});

testCase(5, function () {
function f(x, y) { return x + ':' + y; }function g(a) { return f(a, a = 2); }checkEval(g(1), "1:2");
});

testCase(6, function () {
let a = 1;let o = { m: function(x, y) { return x + ':' + y; } };checkEval(o.m(a, a = 2), "1:2");
});

testCase(7, function () {
let a = 1;let o = { get m() { a = 9;    return function(x, y) { return x + ':' + y + ':' + a; };} };checkEval(o.m(a, a = 2), "9:2:2");
});

testCase(8, function () {
let a = 1;let o = { get x() { a = 2; return 3; } };function f(x, y) { return x + ':' + y; }checkEval(f(a, o.x), "1:3");
});

testCase(9, function () {
let a = 1;function f(x, y) { return x + ':' + y; }Object.defineProperty(globalThis, 'b', {    get: function() { a = 2; return 3; },    configurable: true});let r = f(a, b);delete globalThis.b;checkEval(r, "1:3");
});

testCase(10, function () {
let a = 1;function f(x, y, z) { return x + ':' + y + ':' + z; }checkEval(f(a, (a = 2, a), a = 3), "1:2:3");
});

testCase(11, function () {
let a = 1;function f(x, y, z) { return x + ':' + y + ':' + z; }checkEval(f(a, 0, a = 2), "1:0:2");
});

testCase(12, function () {
let a = 1;function f(x, y) { return x + ':' + y; }checkEval(f(a, ++a), "1:2");
});

testCase(13, function () {
let a = 1;function f(x, y) { return x + ':' + y; }checkEval(f(a, true ? (a = 2) : 0), "1:2");
});

testCase(14, function () {
let a = 0;function f(x, y) { return x + ':' + y; }checkEval(f(a, a ||= 2), "0:2");
});

;__ce.end(undefined);
