/*---
description: njs unit::global_this_9
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Array.name, "Array");
});

testCase(1, function () {
checkEval(Array.length, "1");
});

testCase(2, function () {
checkThrows("ReferenceError", function () {
delete this.Array; Array
});
});

testCase(3, function () {
checkEval(Array.__proto__ === Function.prototype, "true");
});

testCase(4, function () {
checkEval(Array.prototype.constructor === Array, "true");
});

testCase(5, function () {
checkEval(Array.prototype.hasOwnProperty('constructor'), "true");
});

testCase(6, function () {
checkEval(Array.prototype.__proto__ === Object.prototype, "true");
});

testCase(7, function () {
checkEval(Object.prototype.toString.call(Array.prototype), "[object Array]");
});

testCase(8, function () {
checkEval(Array.prototype, "");
});

testCase(9, function () {
checkEval(Array.prototype.length, "0");
});

testCase(10, function () {
checkEval((Array.prototype.length = 3, Array.prototype), ",,");
});

testCase(11, function () {
var o = Object.create(Array.prototype); o.length = 3;checkEval([Array.prototype, Array.prototype.length, o.length], ",0,3");
});

testCase(12, function () {
var o = Object.create(Array.prototype);Object.defineProperty(o, 'length', {value: 3});checkEval([Array.prototype, Array.prototype.length, o.length], ",0,3");
});

testCase(13, function () {
checkEval(Array.constructor === Function, "true");
});

testCase(14, function () {
var a = []; a.join = 'OK'; checkEval(a, "[object Array]");
});

;__ce.end(undefined);
