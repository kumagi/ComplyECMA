/*---
description: njs unit::test_58
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Math.log2('-0'), "-Infinity");
});

testCase(1, function () {
checkEval(Math.log2(1), "0");
});

testCase(2, function () {
checkEval(Math.log2(Infinity), "Infinity");
});

testCase(3, function () {
checkEval(Math.log2(128), "7");
});

testCase(4, function () {
checkEval(Math.max(), "-Infinity");
});

testCase(5, function () {
checkEval(Math.max(0, -0), "0");
});

testCase(6, function () {
checkEval(Math.max(-0, 0), "0");
});

testCase(7, function () {
checkEval(Math.max(null), "0");
});

testCase(8, function () {
checkEval(Math.max(undefined), "NaN");
});

testCase(9, function () {
checkEval(Math.max(1, 2, 3, undefined), "NaN");
});

testCase(10, function () {
checkEval(Math.max(1, 2, 3, NaN), "NaN");
});

testCase(11, function () {
checkEval(Math.max('1', '2', '5'), "5");
});

testCase(12, function () {
checkEval(Math.max(5, {valueOf: function () {return 10}}, 6), "10");
});

testCase(13, function () {
checkEval(Math.max(5, {valueOf: function () {return 10}}, 20), "20");
});

testCase(14, function () {
checkEval(Math.max(5, undefined, 20), "NaN");
});

;__ce.end(undefined);
