/*---
description: go-quickjs TestArithmetic
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(1 + 2, "3");
});

testCase(1, function () {
checkEval(10 - 3, "7");
});

testCase(2, function () {
checkEval(6 * 7, "42");
});

testCase(3, function () {
checkEval(10 / 4, "2.5");
});

testCase(4, function () {
checkEval(10 % 3, "1");
});

testCase(5, function () {
checkEval(2 ** 10, "1024");
});

testCase(6, function () {
checkEval(-5, "-5");
});

testCase(7, function () {
checkEval(1 / 0, "Infinity");
});

testCase(8, function () {
checkEval(-1 / 0, "-Infinity");
});

testCase(9, function () {
checkEval(0 / 0, "NaN");
});

testCase(10, function () {
checkEval(-7 % 3, "-1");
});

testCase(11, function () {
checkEval(7 % -3, "1");
});

testCase(12, function () {
checkEval(0.1 + 0.2, "0.30000000000000004");
});

;__ce.end(undefined);
