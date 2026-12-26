/*---
description: njs unit::NetBSD_7_pow_0_negative_Infinity_5
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(-1 >> -1, "-1");
});

testCase(1, function () {
checkEval(-2147483648 >> 0, "-2147483648");
});

testCase(2, function () {
checkEval(-2147483648 >> -1, "-1");
});

testCase(3, function () {
checkEval(9223372036854775808 >> 0, "0");
});

testCase(4, function () {
checkEval(9223372036854777856 >> 0, "2048");
});

testCase(5, function () {
checkEval(-9223372036854777856 >> 0, "-2048");
});

testCase(6, function () {
checkEval(NaN >> 0, "0");
});

testCase(7, function () {
checkEval(-1 >>> 30, "3");
});

testCase(8, function () {
checkEval(NaN >>> 1, "0");
});

testCase(9, function () {
checkEval(9223372036854775808 >>> 1, "0");
});

testCase(10, function () {
checkEval(-1 >>> 0, "4294967295");
});

testCase(11, function () {
checkEval(-1 >>> -1, "1");
});

testCase(12, function () {
checkEval(-2147483648 >>> 0, "2147483648");
});

testCase(13, function () {
checkEval(-2147483648 >>> -1, "1");
});

testCase(14, function () {
checkEval(9223372036854775808 >>> 0, "0");
});

;__ce.end(undefined);
