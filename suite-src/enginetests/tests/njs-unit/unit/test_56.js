/*---
description: njs unit::test_56
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Math.imul(Number.MAX_VALUE, 1), "0");
});

testCase(1, function () {
checkEval(Math.imul(1, -Number.MAX_VALUE), "0");
});

testCase(2, function () {
checkEval(Math.log(), "NaN");
});

testCase(3, function () {
checkEval(Math.log('abc'), "NaN");
});

testCase(4, function () {
checkEval(Math.log(-1), "NaN");
});

testCase(5, function () {
checkEval(Math.log(0), "-Infinity");
});

testCase(6, function () {
checkEval(Math.log('-0'), "-Infinity");
});

testCase(7, function () {
checkEval(Math.log(1), "0");
});

testCase(8, function () {
checkEval(Math.log(Infinity), "Infinity");
});

testCase(9, function () {
checkEval(Math.log(Math.E), "1");
});

testCase(10, function () {
checkEval(Math.log10(), "NaN");
});

testCase(11, function () {
checkEval(Math.log10('abc'), "NaN");
});

testCase(12, function () {
checkEval(Math.log10(-1), "NaN");
});

testCase(13, function () {
checkEval(Math.log10(0), "-Infinity");
});

testCase(14, function () {
checkEval(Math.log10('-0'), "-Infinity");
});

;__ce.end(undefined);
