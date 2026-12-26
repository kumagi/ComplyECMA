/*---
description: njs unit::Labels
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var n = 0; a:{n++}; a:{n++}; checkEval(n, "2");
});

testCase(2, function () {
checkEval(evalText("a\n:\n1"), "1");
});

testCase(3, function () {
checkEval(evalText("a\n\n:1"), "1");
});

testCase(4, function () {
checkEval(evalText("a:\n\n1"), "1");
});

testCase(5, function () {
checkEval(evalText("a:;"), "undefined");
});

testCase(6, function () {
checkThrows("SyntaxError", "a:\n\n");
});

testCase(7, function () {
checkEval(evalText("a : var n = 0; b :++n"), "1");
});

testCase(8, function () {
var r = 0; outer: for (;;) { inner: break outer; r++ } checkEval(r, "0");
});

testCase(9, function () {
var r = 0; outer: for (; r < 3; r++) {inner: continue outer } checkEval(r, "3");
});

testCase(10, function () {
var x = 0, f = () => ++x;a: x = 1; b: x++; c: f(); d: [1,2].length;e: 's'; g: typeof x; checkEval(x, "3");
});

testCase(11, function () {
checkThrows("SyntaxError", "a:{a:1}");
});

testCase(12, function () {
checkThrows("SyntaxError", "for (var i in [1]) {break b}");
});

testCase(13, function () {
checkThrows("SyntaxError", "for (var i in [1]) {continue b}");
});

testCase(14, function () {
checkThrows("SyntaxError", "a:{break b}");
});

;__ce.end(undefined);
