/*---
description: njs unit::Recursive_fibonacci_9
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var f = function(a, b) { return this + a + b };var b = f.bind('1', '2', '3'); checkEval(b.call('0'), "123");
});

testCase(1, function () {
var f = function(a, b) { return this + a + b };var b = f.bind('1', '2', '3'); checkEval(b.call(), "123");
});

testCase(2, function () {
var f = function(a, b) { return this + a + b };var b = f.bind('1'); checkEval(b.apply('0', ['2', '3']), "123");
});

testCase(3, function () {
var f = function(a, b) { return this + a + b };var b = f.bind('1', '2'); checkEval(b.apply('0', ['3']), "123");
});

testCase(4, function () {
var f = function(a, b) { return this + a + b };var b = f.bind('1', '2', '3'); checkEval(b.apply('0'), "123");
});

testCase(5, function () {
var f = function(a, b) { return this + a + b };var b = f.bind('1', '2', '3'); checkEval(b.apply(), "123");
});

testCase(6, function () {
function f(a, b) { return this + a + b }var b = f.bind('1', '2', '3'); checkEval(b.apply(), "123");
});

testCase(7, function () {
function f() { var a; return (function() { a = 1; return a; }).bind()() } checkEval(f(), "1");
});

testCase(8, function () {
function f() { var a; function baz() { a = 1; return a; } return baz.bind()(); } checkEval(f(), "1");
});

testCase(9, function () {
checkEval((function(){ var a = 1; return (function() { return a; })})().bind()(), "1");
});

testCase(10, function () {
function f() { var a = 1; function baz() { return a; } return baz; } checkEval(f().bind()(), "1");
});

testCase(11, function () {
function f() { var t = 1; function baz() { return t; } return baz; }checkEval(f().bind()(), "1");
});

testCase(12, function () {
checkEval((function(a) { var s = typeof g, q = g; var g = 1; s += typeof g; function g(b) { return a + b }; return q; })(1)(2), "3");
});

testCase(13, function () {
checkEval((function(a) { var g = f; var f = 1; function f() { return a; } return g; })(42)(), "42");
});

testCase(14, function () {
function f(a, b) { return a + b }checkEval(f(3,4) === f.bind()(3,4), "true");
});

;__ce.end(undefined);
