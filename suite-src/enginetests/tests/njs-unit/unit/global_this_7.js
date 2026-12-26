/*---
description: njs unit::global_this_7
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var __proto__ = 'a'; checkEval(({__proto__}).__proto__, "a");
});

testCase(1, function () {
var __proto__ = 'a'; checkEval(({__proto__, '__proto__':'b'}).__proto__, "a");
});

testCase(2, function () {
var __proto__ = 'a'; checkEval(({__proto__:null, __proto__}).__proto__, "a");
});

testCase(3, function () {
checkEval(({__proto__:null, ['__proto__']:'a'}).__proto__, "a");
});

testCase(4, function () {
checkEval(({__proto__() { return 123; }}).__proto__(), "123");
});

testCase(5, function () {
checkEval(({['__prot' + 'o__']: 123}).__proto__, "123");
});

testCase(6, function () {
checkEval(({}).__proto__.constructor === Object, "true");
});

testCase(7, function () {
checkEval(({}).constructor === Object, "true");
});

testCase(8, function () {
checkEval(({}).constructor(), "[object Object]");
});

testCase(9, function () {
var a = Object.__proto__; checkEval(a(), "undefined");
});

testCase(10, function () {
checkEval(Object.__proto__(), "undefined");
});

testCase(11, function () {
var a = Array(3); checkEval(a, ",,");
});

testCase(12, function () {
var a = Array(); checkEval(a.length, "0");
});

testCase(13, function () {
var a = Array(0); checkEval(a.length, "0");
});

testCase(14, function () {
var a = Array(true); checkEval(a, "true");
});

;__ce.end(undefined);
