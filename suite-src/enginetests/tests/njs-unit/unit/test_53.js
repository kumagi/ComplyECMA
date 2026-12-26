/*---
description: njs unit::test_53
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
checkEval(Math.expm1(Infinity), "Infinity");
});

testCase(2, function () {
checkEval(Math.expm1(-Infinity), "-1");
});

testCase(3, function () {
checkEval(Math.abs(1 + Math.expm1(1) - Math.E) <= 2 * Number.EPSILON, "true");
});

testCase(4, function () {
checkEval(Math.floor(), "NaN");
});

testCase(5, function () {
checkEval(Math.floor('abc'), "NaN");
});

testCase(6, function () {
checkEval(Math.floor(0), "0");
});

testCase(8, function () {
checkEval(Math.floor('Infinity'), "Infinity");
});

testCase(9, function () {
checkEval(Math.floor(-Infinity), "-Infinity");
});

testCase(10, function () {
checkEval(Math.floor(0.9), "0");
});

testCase(11, function () {
checkEval(Math.floor(-3.1), "-4");
});

testCase(12, function () {
checkEval(Math.fround(), "NaN");
});

testCase(13, function () {
checkEval(Math.fround('abc'), "NaN");
});

testCase(14, function () {
checkEval(Math.fround(0), "0");
});

;__ce.end(undefined);
