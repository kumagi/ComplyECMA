/*---
description: njs unit::NetBSD_7_pow_0_negative_Infinity_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = 'Infinity'; checkEval(a **= 0.1, "Infinity");
});

testCase(1, function () {
var a = Infinity; checkEval(a **= '-0.1', "0");
});

testCase(2, function () {
var a = -Infinity; checkEval(a **= 3, "-Infinity");
});

testCase(3, function () {
var a = '-Infinity'; checkEval(a **= '3.1', "Infinity");
});

testCase(5, function () {
var a = '-Infinity'; checkEval(a **= -2, "0");
});

testCase(6, function () {
var a = '0'; checkEval(a **= 0.1, "0");
});

testCase(7, function () {
var a = 0; checkEval(a **= '-0.1', "Infinity");
});

testCase(9, function () {
var a = '-0'; checkEval(a **= '3.1', "0");
});

testCase(10, function () {
var a = -0; checkEval(a **= '-3', "-Infinity");
});

testCase(11, function () {
var a = '-0'; checkEval(a **= -2, "Infinity");
});

testCase(12, function () {
var a = -3; checkEval(a **= 0.1, "NaN");
});

testCase(13, function () {
checkEval(12 | 6, "14");
});

testCase(14, function () {
checkEval(12 | 'abc', "12");
});

;__ce.end(undefined);
