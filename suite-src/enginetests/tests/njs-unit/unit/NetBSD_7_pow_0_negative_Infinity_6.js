/*---
description: njs unit::NetBSD_7_pow_0_negative_Infinity_6
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(9223372036854777856 >>> 0, "2048");
});

testCase(1, function () {
checkEval(-9223372036854777856 >>> 0, "4294965248");
});

testCase(2, function () {
checkEval(NaN >>> 0, "0");
});

testCase(3, function () {
checkEval(!2, "false");
});

testCase(4, function () {
checkEval(Math.pow(0, '-0.1'), "Infinity");
});

testCase(6, function () {
checkEval(Math.pow('-0', '3.1'), "0");
});

testCase(7, function () {
checkEval(Math.pow(-0, '-3'), "-Infinity");
});

testCase(8, function () {
checkEval(Math.pow('-0', -2), "Infinity");
});

testCase(9, function () {
checkEval(Math.pow(-3, 0.1), "NaN");
});

testCase(10, function () {
var a = Math.random(); checkEval(a >= 0 && a < 1, "true");
});

testCase(11, function () {
checkEval(Math.round(), "NaN");
});

testCase(12, function () {
checkEval(Math.round('abc'), "NaN");
});

testCase(13, function () {
checkEval(Math.round(0), "0");
});

;__ce.end(undefined);
