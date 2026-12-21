/*---
description: go-quickjs TestFunctions
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function f(n) { return n * 2; } checkEval(f(21), "42");
});

testCase(1, function () {
const f = function(n) { return n + 1; }; checkEval(f(1), "2");
});

testCase(2, function () {
const f = n => n * 3; checkEval(f(4), "12");
});

testCase(3, function () {
const f = (a, b) => a + b; checkEval(f(1, 2), "3");
});

testCase(4, function () {
const f = (a, b) => { return a * b; }; checkEval(f(3, 4), "12");
});

testCase(5, function () {
g(); function g() { return 1; } checkEval('ok', "ok");
});

testCase(6, function () {
function f(a, b) { return b; } checkEval(String(f(1)), "undefined");
});

testCase(7, function () {
function f(a) { return a; } checkEval(f(1, 2, 3), "1");
});

testCase(8, function () {
function f(a = 5) { return a; } checkEval(f(), "5");
});

testCase(9, function () {
function f(a = 5) { return a; } checkEval(f(1), "1");
});

;__ce.end(undefined);
