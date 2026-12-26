/*---
description: njs unit::NetBSD_7_pow_0_negative_Infinity
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(0 ** '-0.1', "Infinity");
});

testCase(2, function () {
checkEval('-0' ** '3.1', "0");
});

testCase(3, function () {
checkEval((-0) ** '-3', "-Infinity");
});

testCase(4, function () {
checkEval('-0' ** -2, "Infinity");
});

testCase(5, function () {
checkEval((-3) ** 0.1, "NaN");
});

testCase(7, function () {
var a = 1; checkEval(a **= NaN, "NaN");
});

testCase(8, function () {
var a = 'a'; checkEval(a **= -0, "1");
});

testCase(9, function () {
var a = 1.1; checkEval(a **= Infinity, "Infinity");
});

testCase(10, function () {
var a = -1.1; checkEval(a **= -Infinity, "0");
});

testCase(11, function () {
var a = -1; checkEval(a **= Infinity, "NaN");
});

testCase(12, function () {
var a = 1; checkEval(a **= -Infinity, "NaN");
});

testCase(13, function () {
var a = -0.9; checkEval(a **= Infinity, "0");
});

testCase(14, function () {
var a = 0.9; checkEval(a **= -Infinity, "Infinity");
});

;__ce.end(undefined);
