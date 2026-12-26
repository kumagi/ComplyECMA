/*---
description: njs unit::global_this_11
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(typeof new Boolean, "object");
});

testCase(1, function () {
checkEval(Boolean.name, "Boolean");
});

testCase(2, function () {
checkEval(Boolean.length, "1");
});

testCase(3, function () {
checkEval(Boolean.__proto__ === Function.prototype, "true");
});

testCase(4, function () {
checkEval(Boolean.prototype.constructor === Boolean, "true");
});

testCase(5, function () {
Boolean.prototype.constructor = 1;checkEval(Boolean.prototype.constructor, "1");
});

testCase(6, function () {
var c = Boolean.prototype.constructor;Boolean.prototype.constructor = 1;checkEval([c(0), Boolean.prototype.constructor], "false,1");
});

testCase(7, function () {
checkEval(Boolean.prototype.hasOwnProperty('constructor'), "true");
});

testCase(8, function () {
checkEval(Boolean.prototype.__proto__ === Object.prototype, "true");
});

testCase(9, function () {
checkEval(Object.prototype.toString.call(Boolean.prototype), "[object Boolean]");
});

testCase(10, function () {
checkEval(Boolean.prototype, "false");
});

testCase(11, function () {
checkEval(Boolean.constructor === Function, "true");
});

testCase(12, function () {
checkEval(true.__proto__ === Boolean.prototype, "true");
});

testCase(13, function () {
checkEval(false.__proto__ === Boolean.prototype, "true");
});

testCase(14, function () {
var o = {valueOf() { o = 0; return {}; },         toString() { return '7'; }}; checkEval(+o, "7");
});

;__ce.end(undefined);
