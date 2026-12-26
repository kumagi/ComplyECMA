/*---
description: njs unit::test_62
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Math.tanh('0'), "0");
});

testCase(2, function () {
checkEval(Math.tanh(Infinity), "1");
});

testCase(3, function () {
checkEval(Math.tanh(-Infinity), "-1");
});

testCase(4, function () {
checkEval(Math.abs(Math.tanh(0.5) - (Math.E - 1)/(Math.E + 1)) <= Number.EPSILON, "true");
});

testCase(5, function () {
checkEval(Math.trunc(3.9), "3");
});

testCase(6, function () {
checkEval(Math.trunc(-3.9), "-3");
});

testCase(7, function () {
checkEval(Math.trunc(0), "0");
});

testCase(9, function () {
checkEval(Math.trunc(0.9), "0");
});

testCase(11, function () {
checkEval(Math.trunc(Infinity), "Infinity");
});

testCase(12, function () {
checkEval(Math.trunc(-Infinity), "-Infinity");
});

testCase(13, function () {
checkEval(Math.trunc(NaN), "NaN");
});

testCase(14, function () {
checkEval(Math.trunc(), "NaN");
});

;__ce.end(undefined);
