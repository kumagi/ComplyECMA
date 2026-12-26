/*---
description: njs unit::global_this_15
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Number('1'.repeat(310)), "Infinity");
});

testCase(1, function () {
var o = { valueOf: function() { return 123 } };checkEval(Number(o), "123");
});

testCase(2, function () {
var o = { valueOf: function() { return 123 } };checkEval(new Number(o), "123");
});

testCase(3, function () {
checkEval(typeof Number(1), "number");
});

testCase(4, function () {
checkEval(typeof new Number(1), "object");
});

testCase(5, function () {
checkEval(typeof new Number, "object");
});

testCase(6, function () {
checkEval(Number.name, "Number");
});

testCase(7, function () {
checkEval(Number.length, "1");
});

testCase(8, function () {
checkEval(Number.__proto__ === Function.prototype, "true");
});

testCase(9, function () {
checkEval(Number.prototype.constructor === Number, "true");
});

testCase(10, function () {
checkEval(Number.prototype.hasOwnProperty('constructor'), "true");
});

testCase(11, function () {
checkEval(Number.prototype.__proto__ === Object.prototype, "true");
});

testCase(12, function () {
checkEval(Object.prototype.toString.call(Number.prototype), "[object Number]");
});

testCase(13, function () {
checkEval(Number.prototype, "0");
});

testCase(14, function () {
checkEval(Number.constructor === Function, "true");
});

;__ce.end(undefined);
