/*---
description: njs unit::test_61
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Math.sqrt('abc'), "NaN");
});

testCase(1, function () {
checkEval(Math.sqrt('0'), "0");
});

testCase(3, function () {
checkEval(Math.sqrt(Infinity), "Infinity");
});

testCase(4, function () {
checkEval(Math.sqrt(-0.1), "NaN");
});

testCase(5, function () {
checkEval(Math.sqrt('9.0'), "3");
});

testCase(6, function () {
checkEval(Math.tan(), "NaN");
});

testCase(7, function () {
checkEval(Math.tan('abc'), "NaN");
});

testCase(8, function () {
checkEval(Math.tan('0'), "0");
});

testCase(10, function () {
checkEval(Math.tan(Infinity), "NaN");
});

testCase(11, function () {
checkEval(Math.tan(-Infinity), "NaN");
});

testCase(12, function () {
checkEval(Math.tan(Math.PI/3) + Math.tan(-Math.PI/3), "0");
});

testCase(13, function () {
checkEval(Math.tanh(), "NaN");
});

testCase(14, function () {
checkEval(Math.tanh('abc'), "NaN");
});

;__ce.end(undefined);
