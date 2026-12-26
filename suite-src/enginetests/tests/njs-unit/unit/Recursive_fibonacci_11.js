/*---
description: njs unit::Recursive_fibonacci_11
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
let a = 1;function f(x, y) { return x + ':' + y; }function g(v) { return v; }checkEval(f(a, g(a = 2)), "1:2");
});

testCase(1, function () {
function f(x, y) { return x + ':' + y; }function g() { let a = 1;    return function() { return f(a, a = 2); };}checkEval(g()(), "1:2");
});

testCase(2, function () {
let a = 1;function F(x, y) { this.v = x + ':' + y; }checkEval(new F(a, a = 2).v, "1:2");
});

testCase(3, function () {
let a = 1;function f(x, y, z) { return x + ':' + y + ':' + z; }checkEval(f(a, [a = 2][0], { k: a = 3 }.k), "1:2:3");
});

testCase(4, function () {
let o = { x: 1 };function f(x, y) { return x + ':' + y; }checkEval(f(o.x, o.x = 2), "1:2");
});

testCase(5, function () {
let a = 1;let f = function(x, y) { return 'orig:' + x + ':' + y; };checkEval(f(a, (f = function() { return 'new'; }, a = 2)), "orig:1:2");
});

testCase(6, function () {
function F(a, b) { return }checkEval(F.prototype.constructor === F, "true");
});

testCase(7, function () {
function F() { return }F.prototype.ok = 'OK';var o = new F(); checkEval(o.ok, "OK");
});

testCase(8, function () {
function F() { return }var o = new F();checkEval(o.constructor === F, "true");
});

testCase(9, function () {
function F() { return }var o = new F();checkEval(o.__proto__ === F.prototype, "true");
});

testCase(10, function () {
var f = { F: function(){} }; var o = new f.F();checkEval(o.__proto__ === f.F.prototype, "true");
});

testCase(11, function () {
function F(){}; checkEval(typeof F.prototype, "object");
});

testCase(12, function () {
var F = function (){}; checkEval(typeof F.prototype, "object");
});

testCase(13, function () {
checkThrows("TypeError", function () {
var F = function (){}; F.prototype = NaN; ({}) instanceof F
});
});

testCase(14, function () {
var F = function() {};checkEval([F, F].map((x)=>Object.getOwnPropertyDescriptor(x, 'prototype').writable).every((x)=> x === true), "true");
});

;__ce.end(undefined);
