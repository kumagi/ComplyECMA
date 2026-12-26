/*---
description: njs unit::test_49
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Math.atan2('-Infinity', -Infinity) + 3*Math.PI/4, "0");
});

testCase(1, function () {
checkEval(Math.atan2(1, 1) - Math.atan2(-5, -5) - Math.PI, "0");
});

testCase(2, function () {
checkEval(Math.atanh(), "NaN");
});

testCase(3, function () {
checkEval(Math.atanh('abc'), "NaN");
});

testCase(4, function () {
checkEval(Math.atanh(-1.1), "NaN");
});

testCase(5, function () {
checkEval(Math.atanh(1.1), "NaN");
});

testCase(6, function () {
checkEval(Math.atanh(1), "Infinity");
});

testCase(7, function () {
checkEval(Math.atanh('-1'), "-Infinity");
});

testCase(8, function () {
checkEval(Math.atanh(0), "0");
});

testCase(10, function () {
checkEval(Math.abs(1 - Math.atanh((Math.E - 1)/(Math.E + 1)) * 2) <= Number.EPSILON, "true");
});

testCase(11, function () {
checkEval(Math.cbrt(), "NaN");
});

testCase(12, function () {
checkEval(Math.cbrt('abc'), "NaN");
});

testCase(13, function () {
checkEval(Math.cbrt(0), "0");
});

;__ce.end(undefined);
