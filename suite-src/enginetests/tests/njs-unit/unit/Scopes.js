/*---
description: njs unit::Scopes
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function f(x) { a = x } var a; f(5); checkEval(a, "5");
});

testCase(1, function () {
function f(x) { var a = x } var a = 2; f(5); checkEval(a, "2");
});

testCase(2, function () {
function f(a) { return a } var a = '2'; checkEval(a + f(5), "25");
});

testCase(3, function () {
for (var i = 0; i < 5; i++); checkEval(i, "5");
});

testCase(4, function () {
for (var i = 0, j; i < 5; i++); checkEval(j, "undefined");
});

testCase(5, function () {
for (var i = 0, j, k = 3; i < 5; i++); checkEval(k, "3");
});

testCase(6, function () {
var o = { a: 1, b: 2, c: 3 }, s = ''; for (var i in o) { s += i }; checkEval(s, "abc");
});

testCase(7, function () {
var o = { a: 1, b: 2, c: 3 }; for (var i in o); checkEval(i, "c");
});

testCase(8, function () {
var o = {}; i = 7; for (var i in o); checkEval(i, "7");
});

testCase(9, function () {
var a = [1,2,3]; for (var i in a); checkEval(i, "2");
});

;__ce.end(undefined);
