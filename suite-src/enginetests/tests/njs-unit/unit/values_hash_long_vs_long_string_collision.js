/*---
description: njs unit::values_hash_long_vs_long_string_collision
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('XXXXXXXXXXXXXXXQWEEAB' + 'XXXXXXXXXXXXXXXZHGP', "XXXXXXXXXXXXXXXQWEEABXXXXXXXXXXXXXXXZHGP");
});

testCase(1, function () {
checkEval('SHAAAB' + 'XXXXXXXXXXXXXXXUETBF', "SHAAABXXXXXXXXXXXXXXXUETBF");
});

testCase(2, function () {
checkEval('XXXXXXXXXXXXXXXUETBF' + 'SHAAAB', "XXXXXXXXXXXXXXXUETBFSHAAAB");
});

testCase(3, function () {
checkEval('XUBAAAB' + 'XGYXKY', "XUBAAABXGYXKY");
});

testCase(4, function () {
checkEval(String.__proto__ === Function.prototype, "true");
});

testCase(5, function () {
checkEval(Object.prototype.toString.call(String.prototype), "[object String]");
});

testCase(6, function () {
checkEval(String.prototype, "");
});

testCase(7, function () {
checkEval(String.prototype.length, "0");
});

testCase(8, function () {
checkEval(String.prototype.constructor === String, "true");
});

testCase(9, function () {
checkEval(String.prototype.hasOwnProperty('constructor'), "true");
});

testCase(10, function () {
checkEval(String.prototype.__proto__ === Object.prototype, "true");
});

testCase(11, function () {
checkEval(''.__proto__ === String.prototype, "true");
});

testCase(12, function () {
checkEval(String.constructor === Function, "true");
});

testCase(13, function () {
checkEval('test'.__proto__ === String.prototype, "true");
});

testCase(14, function () {
var s = String('abc'); checkEval(s.__proto__ === String.prototype, "true");
});

;__ce.end(undefined);
