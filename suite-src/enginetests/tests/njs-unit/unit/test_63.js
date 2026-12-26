/*---
description: njs unit::test_63
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Math, "[object Math]");
});

testCase(1, function () {
Math.x = function (x) {return 2*x;}; checkEval(Math.x(3), "6");
});

testCase(3, function () {
checkEval(isNaN.name, "isNaN");
});

testCase(4, function () {
checkEval(isNaN.length, "1");
});

testCase(5, function () {
checkEval(typeof isNaN, "function");
});

testCase(6, function () {
checkEval(typeof isNaN.length, "number");
});

testCase(7, function () {
checkEval(isNaN(), "true");
});

testCase(8, function () {
checkEval(isNaN(123), "false");
});

testCase(9, function () {
checkEval(isNaN('123'), "false");
});

testCase(10, function () {
checkEval(isNaN('Infinity'), "false");
});

testCase(11, function () {
checkEval(isNaN('abc'), "true");
});

testCase(13, function () {
checkEval(isFinite.name, "isFinite");
});

testCase(14, function () {
checkEval(isFinite.length, "1");
});

;__ce.end(undefined);
