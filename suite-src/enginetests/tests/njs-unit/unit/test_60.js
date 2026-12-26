/*---
description: njs unit::test_60
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Math.pow(1.1, Infinity), "Infinity");
});

testCase(1, function () {
checkEval(Math.pow(-1.1, -Infinity), "0");
});

testCase(2, function () {
checkEval(Math.pow(-1, Infinity), "NaN");
});

testCase(3, function () {
checkEval(Math.pow(1, -Infinity), "NaN");
});

testCase(4, function () {
checkEval(Math.pow(-0.9, Infinity), "0");
});

testCase(5, function () {
checkEval(Math.pow(0.9, -Infinity), "Infinity");
});

testCase(6, function () {
checkEval(Math.pow('Infinity', 0.1), "Infinity");
});

testCase(7, function () {
checkEval(Math.pow(Infinity, '-0.1'), "0");
});

testCase(8, function () {
checkEval(Math.pow(-Infinity, 3), "-Infinity");
});

testCase(9, function () {
checkEval(Math.pow('-Infinity', '3.1'), "Infinity");
});

testCase(11, function () {
checkEval(Math.pow('-Infinity', -2), "0");
});

testCase(12, function () {
checkEval(Math.pow('0', 0.1), "0");
});

testCase(13, function () {
checkEval(Math.abs(Math.sinh(1) - (Math.E - 1/Math.E)/2) <= Number.EPSILON, "true");
});

testCase(14, function () {
checkEval(Math.sqrt(), "NaN");
});

;__ce.end(undefined);
