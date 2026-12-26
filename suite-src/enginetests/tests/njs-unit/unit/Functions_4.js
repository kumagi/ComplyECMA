/*---
description: njs unit::Functions_4
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function f() { ; } checkEval(f(), "undefined");
});

testCase(1, function () {
function f() { ;; } checkEval(f(), "undefined");
});

testCase(2, function () {
function f() { return } checkEval(f(), "undefined");
});

testCase(3, function () {
function f() { return; } checkEval(f(), "undefined");
});

testCase(4, function () {
function f() { return;; } checkEval(f(), "undefined");
});

testCase(5, function () {
function f() { return 1 } checkEval(f(), "1");
});

testCase(6, function () {
function f() { return 1; } checkEval(f(), "1");
});

testCase(7, function () {
function f() { return 1;; } checkEval(f(), "1");
});

testCase(8, function () {
function f() { return 1
 2 } checkEval(f(), "1");
});

testCase(9, function () {
checkThrows("SyntaxError", "(function f() { return 2.toString(); })()");
});

testCase(10, function () {
checkEval((function f() { return 2..toString(); })(), "2");
});

testCase(11, function () {
function f(a) { if (a) return 'OK' } checkEval(f(1)+f(0), "OKundefined");
});

testCase(12, function () {
function f(a) { if (a) return 'OK'; } checkEval(f(1)+f(0), "OKundefined");
});

testCase(13, function () {
function f(a) { if (a) return 'OK';; } checkEval(f(1)+f(0), "OKundefined");
});

testCase(14, function () {
checkThrows("TypeError", function () {
var a = 1; a()
});
});

;__ce.end(undefined);
