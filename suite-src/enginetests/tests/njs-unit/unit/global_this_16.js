/*---
description: njs unit::global_this_16
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(0..__proto__ === Number.prototype, "true");
});

testCase(1, function () {
var n = Number(1); checkEval(n.__proto__ === Number.prototype, "true");
});

testCase(2, function () {
var n = new Number(1); checkEval(n.__proto__ === Number.prototype, "true");
});

testCase(3, function () {
checkEval(Number.isFinite(), "false");
});

testCase(4, function () {
checkEval(Number.isFinite(123), "true");
});

testCase(5, function () {
checkEval(Number.isFinite('123'), "false");
});

testCase(6, function () {
checkEval(Number.isFinite(Infinity), "false");
});

testCase(7, function () {
checkEval(Number.isFinite(NaN), "false");
});

testCase(8, function () {
checkEval(Number.isInteger(), "false");
});

testCase(9, function () {
checkEval(Number.isInteger('123'), "false");
});

testCase(10, function () {
checkEval(Number.isInteger(123), "true");
});

testCase(11, function () {
checkEval(Number.isInteger(-123.0), "true");
});

testCase(12, function () {
checkEval(Number.isInteger(123.4), "false");
});

testCase(13, function () {
checkEval(Number.isInteger(Infinity), "false");
});

testCase(14, function () {
checkEval(Number.isInteger(NaN), "false");
});

;__ce.end(undefined);
