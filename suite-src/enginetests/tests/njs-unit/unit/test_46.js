/*---
description: njs unit::test_46
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Math.asin('abc'), "NaN");
});

testCase(1, function () {
checkEval(Math.asin(1.1), "NaN");
});

testCase(2, function () {
checkEval(Math.asin(-1.1), "NaN");
});

testCase(3, function () {
checkEval(Math.asin(0), "0");
});

testCase(5, function () {
checkEval(Math.asin(1) - Math.PI/2, "0");
});

testCase(6, function () {
checkEval(Math.asinh(), "NaN");
});

testCase(7, function () {
checkEval(Math.asinh('abc'), "NaN");
});

testCase(8, function () {
checkEval(Math.asinh(0), "0");
});

testCase(10, function () {
checkEval(Math.asinh(Infinity), "Infinity");
});

testCase(11, function () {
checkEval(Math.asinh(-Infinity), "-Infinity");
});

testCase(12, function () {
checkEval(Math.asinh((Math.E - 1/Math.E)/2), "1");
});

testCase(13, function () {
checkEval(Math.atan(), "NaN");
});

testCase(14, function () {
checkEval(Math.atan(NaN), "NaN");
});

;__ce.end(undefined);
