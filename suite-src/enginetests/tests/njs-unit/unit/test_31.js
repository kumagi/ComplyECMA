/*---
description: njs unit::test_31
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var i = [1,2,3].entries();checkEval([i.next(), i.next(), i.next(), i.next()].map((x) => x.value), "0,1,1,2,2,3,");
});

testCase(1, function () {
var i = Array.prototype.keys.call('abc');checkEval([i.next(), i.next(), i.next(), i.next()].map((x) => x.done), "false,false,false,true");
});

testCase(2, function () {
var i = Array.prototype.values.call('abc');checkEval([i.next(), i.next(), i.next(), i.next()].map((x) => x.value), "a,b,c,");
});

testCase(3, function () {
var x = [true, 1, Symbol()];checkEval(x.map((x) => Array.prototype.keys.call(x).next()).every((x) => x.done), "true");
});

testCase(4, function () {
var x = [true, 1, Symbol()];x.forEach((x) => Object.getPrototypeOf(Object(x)).length = 1);checkEval(x.map((x) => Array.prototype.keys.call(x).next()).every((x) => !x.done), "true");
});

testCase(5, function () {
var x = Object.getPrototypeOf(Object.getPrototypeOf([].keys()));checkEval(typeof x[Symbol.iterator] == 'function', "true");
});

testCase(6, function () {
var x = Object.getPrototypeOf(Object.getPrototypeOf([].keys()));checkEval(x[Symbol.iterator]() === x, "true");
});

testCase(7, function () {
var x = Object.getPrototypeOf([].keys());checkEval(typeof x.next == 'function', "true");
});

testCase(8, function () {
var x = Object.getPrototypeOf([].keys());checkEval(x[Symbol.toStringTag] == 'Array Iterator', "true");
});

testCase(9, function () {
checkThrows("RangeError", function () {
var s = 'x'.repeat(1 << 18);var r = '$1'.repeat(1 << 14);s.replace(/(.+)/g, r)
});
});

testCase(10, function () {
var a = 'abcdefgh'; checkEval(a.substr(3, 15), "defgh");
});

testCase(11, function () {
checkEval('abcdefgh'.substr(3, 15), "defgh");
});

testCase(12, function () {
checkEval('abcdefghijklmno'.substr(3, 4), "defg");
});

testCase(13, function () {
checkEval('abcdefghijklmno'.substr(-3, 2), "mn");
});

testCase(14, function () {
checkEval('abcdefgh'.substr(100, 120), "");
});

;__ce.end(undefined);
