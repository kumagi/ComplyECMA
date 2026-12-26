/*---
description: njs unit::test_59
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Math.max(-10, null, -30), "0");
});

testCase(1, function () {
checkEval(Math.min(), "Infinity");
});

testCase(4, function () {
checkEval(Math.min(null), "0");
});

testCase(5, function () {
checkEval(Math.min(undefined), "NaN");
});

testCase(6, function () {
checkEval(Math.min(1, 2, 3, undefined), "NaN");
});

testCase(7, function () {
checkEval(Math.min(1, 2, 3, NaN), "NaN");
});

testCase(8, function () {
checkEval(Math.min('1', '2', '5'), "1");
});

testCase(9, function () {
checkEval(Math.pow(2, 5), "32");
});

testCase(10, function () {
checkEval(Math.pow(2), "NaN");
});

testCase(11, function () {
checkEval(Math.pow(), "NaN");
});

testCase(12, function () {
checkEval(Math.pow(1, NaN), "NaN");
});

testCase(13, function () {
checkEval(Math.pow(3, NaN), "NaN");
});

testCase(14, function () {
checkEval(Math.pow('a', -0), "1");
});

;__ce.end(undefined);
