/*---
description: njs unit::Recursive_fibonacci_8
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
checkThrows("TypeError", function () {
function f() { function g() { g = undefined; }; g(); g(); };f()
});
});

testCase(3, function () {
function f(a) { return this+a }; var a = f; checkEval(a.call('0', 1), "01");
});

testCase(4, function () {
function f(a) { return this+a }; checkEval(f.call('0', 1), "01");
});

testCase(5, function () {
function f(a) { return this+a };function g(f, a, b) { return f.call(a, b) }; checkEval(g(f, '0', 1), "01");
});

testCase(6, function () {
function f(a) { return this+a };var o = { g: function (f, a, b) { return f.call(a, b) } };checkEval(o.g(f, '0', 1), "01");
});

testCase(7, function () {
checkThrows("TypeError", function () {
var concat = ''.concat; concat(1,2,3)
});
});

testCase(8, function () {
var concat = ''.concat; checkEval(concat.call(1,2,3), "123");
});

testCase(9, function () {
var concat = ''.concat; concat.yes = 'OK';checkEval(concat.call(1,2,3, concat.yes), "123OK");
});

testCase(10, function () {
var f = function(a, b) { return this + a + b };var b = f.bind('1'); checkEval(b('2', '3'), "123");
});

testCase(11, function () {
var f = function(a, b) { return this + a + b };var b = f.bind('1', '2'); checkEval(b('3'), "123");
});

testCase(12, function () {
var f = function(a, b) { return this + a + b };var b = f.bind('1', 2, '3'); checkEval(b(), "123");
});

testCase(13, function () {
var f = function(a, b) { return this + a + b };var b = f.bind('1'); checkEval(b.call('0', '2', '3'), "123");
});

testCase(14, function () {
var f = function(a, b) { return this + a + b };var b = f.bind('1', '2'); checkEval(b.call('0', '3'), "123");
});

;__ce.end(undefined);
