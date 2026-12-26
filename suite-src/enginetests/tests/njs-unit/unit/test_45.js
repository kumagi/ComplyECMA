/*---
description: njs unit::test_45
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "RegExp('abc', {})");
});

testCase(1, function () {
checkEval(RegExp(/expr/), "/expr/");
});

testCase(2, function () {
checkEval(RegExp(/expr/i).ignoreCase, "true");
});

testCase(3, function () {
checkThrows("SyntaxError", "RegExp(/expr/, 'x')");
});

testCase(4, function () {
checkEval(RegExp(new RegExp('expr')), "/expr/");
});

testCase(5, function () {
checkEval(RegExp(RegExp('[^]+|[^][^]')).test('| \na'), "true");
});

testCase(6, function () {
checkThrows("SyntaxError", "RegExp('a++')");
});

testCase(7, function () {
checkEval(RegExp('[a++]'), "/[a++]/");
});

testCase(8, function () {
checkEval(RegExp(new RegExp('expr')).multiline, "false");
});

testCase(9, function () {
checkEval(RegExp(new RegExp('expr'), 'm').multiline, "true");
});

testCase(10, function () {
checkThrows("TypeError", function () {
[0].map(RegExp().toString)
});
});

testCase(11, function () {
var arr = /\1(A)/.exec('AA');checkEval([arr[0], arr[1]], "A,A");
});

testCase(12, function () {
checkEval(Math.abs(Math.acosh((1/Math.E + Math.E)/2) - 1) <= Number.EPSILON, "true");
});

testCase(13, function () {
checkEval(Math.asin(), "NaN");
});

testCase(14, function () {
checkEval(Math.asin(NaN), "NaN");
});

;__ce.end(undefined);
