/*---
description: njs unit::Numbers
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(0, "0");
});

testCase(2, function () {
checkEval(.0, "0");
});

testCase(3, function () {
checkEval(0.1, "0.1");
});

testCase(4, function () {
checkEval(.9, "0.9");
});

testCase(5, function () {
checkEval(-.0_1, "-0.01");
});

testCase(6, function () {
checkEval(0.000_001, "0.000001");
});

testCase(7, function () {
checkEval(0.00000_123456, "0.00000123456");
});

testCase(8, function () {
checkEval(0.0000001, "1e-7");
});

testCase(9, function () {
checkEval(1.1000000, "1.1");
});

testCase(10, function () {
checkEval(1_0, "10");
});

testCase(11, function () {
checkEval(99_999_999_999_999_999_999, "100000000000000000000");
});

testCase(12, function () {
checkEval(9999999999999999999_9.1_1_1, "100000000000000000000");
});

testCase(13, function () {
checkEval(999999999999999999999, "1e+21");
});

testCase(14, function () {
checkEval(9223372036854775808, "9223372036854776000");
});

;__ce.end(undefined);
