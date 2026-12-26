/*---
description: njs unit::test_52
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Math.cosh('0'), "1");
});

testCase(1, function () {
checkEval(Math.cosh(-0), "1");
});

testCase(2, function () {
checkEval(Math.cosh(Infinity), "Infinity");
});

testCase(3, function () {
checkEval(Math.cosh(-Infinity), "Infinity");
});

testCase(4, function () {
checkEval(Math.abs(Math.cosh(1) - (1/Math.E + Math.E)/2) <= Number.EPSILON, "true");
});

testCase(5, function () {
checkEval(Math.exp(), "NaN");
});

testCase(6, function () {
checkEval(Math.exp('abc'), "NaN");
});

testCase(7, function () {
checkEval(Math.exp('0'), "1");
});

testCase(8, function () {
checkEval(Math.exp(-0), "1");
});

testCase(9, function () {
checkEval(Math.exp(Infinity), "Infinity");
});

testCase(10, function () {
checkEval(Math.exp(-Infinity), "0");
});

testCase(11, function () {
checkEval(Math.abs(Math.exp(1) - Math.E) <= 2 * Number.EPSILON, "true");
});

testCase(12, function () {
checkEval(Math.expm1(), "NaN");
});

testCase(13, function () {
checkEval(Math.expm1('abc'), "NaN");
});

testCase(14, function () {
checkEval(Math.expm1('0'), "0");
});

;__ce.end(undefined);
