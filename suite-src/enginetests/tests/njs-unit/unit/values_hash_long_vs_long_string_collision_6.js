/*---
description: njs unit::values_hash_long_vs_long_string_collision_6
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(RegExp.prototype, "/(?:)/");
});

testCase(1, function () {
checkEval(RegExp.constructor === Function, "true");
});

testCase(2, function () {
checkEval(/./.__proto__ === RegExp.prototype, "true");
});

testCase(3, function () {
checkEval(toString(), "[object Undefined]");
});

testCase(5, function () {
checkEval(Object.prototype.toString.call(), "[object Undefined]");
});

testCase(6, function () {
checkEval(Object.prototype.toString.call().length, "18");
});

testCase(7, function () {
checkEval(Object.prototype.toString.call(undefined), "[object Undefined]");
});

testCase(8, function () {
checkEval(Object.prototype.toString.call(null), "[object Null]");
});

testCase(9, function () {
checkEval(Object.prototype.toString.call(true), "[object Boolean]");
});

testCase(10, function () {
Boolean.prototype[Symbol.toStringTag] = 'XXX';checkEval(Object.prototype.toString.call(true), "[object XXX]");
});

testCase(11, function () {
checkEval(Object.prototype.toString.call(1), "[object Number]");
});

testCase(12, function () {
checkEval(Object.prototype.toString.call(''), "[object String]");
});

testCase(13, function () {
checkEval(Object.prototype.toString.call({}), "[object Object]");
});

testCase(14, function () {
checkEval(Object.prototype.toString.call([]), "[object Array]");
});

;__ce.end(undefined);
