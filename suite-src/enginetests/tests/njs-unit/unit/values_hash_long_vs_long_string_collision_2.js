/*---
description: njs unit::values_hash_long_vs_long_string_collision_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var s = new String('abc'); checkEval(s.__proto__ === String.prototype, "true");
});

testCase(1, function () {
checkEval('test'.constructor === String, "true");
});

testCase(2, function () {
checkEval('test'.constructor.prototype === String.prototype, "true");
});

testCase(4, function () {
checkEval(Function.name, "Function");
});

testCase(5, function () {
checkEval(Function.length, "1");
});

testCase(6, function () {
checkEval(Function.__proto__ === Function.prototype, "true");
});

testCase(7, function () {
checkEval(Function.prototype.constructor === Function, "true");
});

testCase(8, function () {
checkEval(Function.prototype.hasOwnProperty('constructor'), "true");
});

testCase(9, function () {
checkEval(Function.prototype.__proto__ === Object.prototype, "true");
});

testCase(10, function () {
checkEval(Object.prototype.toString.call(Function.prototype), "[object Function]");
});

testCase(12, function () {
checkEval(Function.prototype.length, "0");
});

testCase(13, function () {
checkEval(Function.constructor === Function, "true");
});

;__ce.end(undefined);
