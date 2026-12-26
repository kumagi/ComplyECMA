/*---
description: njs unit::RegExp_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(/./.exec === RegExp.prototype.exec, "true");
});

testCase(1, function () {
checkEval(/./['exec'] === RegExp.prototype.exec, "true");
});

testCase(2, function () {
checkEval(/./[Symbol.replace] === RegExp.prototype[Symbol.replace], "true");
});

testCase(3, function () {
checkEval(/^[A-Za-z0-9+/]{4}$/.test('////')
, "true");
});

testCase(4, function () {
checkEval('[]!"#$%&\'()*+,.\/:;<=>?@\^_`{|}-'.split('').every(ch=>/[\]\[!"#$%&'()*+,.\/:;<=>?@\^_`{|}-]/.test(ch)), "true");
});

testCase(5, function () {
checkEval(/a\q/.test('a\q'), "true");
});

testCase(6, function () {
checkEval(/\u200d\ud800-/, "/\\u200d\\ud800-/");
});

testCase(7, function () {
checkEval(/(\.(?!com|org)|\/)/.test('ah.info'), "true");
});

testCase(8, function () {
checkEval(/^$/.test(''), "true");
});

testCase(9, function () {
var a = /\d/; checkEval(a.test('123'), "true");
});

testCase(10, function () {
var a = /\d/; checkEval(a.test('abc'), "false");
});

testCase(11, function () {
checkEval(/\d/.test('123'), "true");
});

testCase(12, function () {
checkEval(/\d/.test(123), "true");
});

testCase(13, function () {
checkEval(/undef/.test(), "true");
});

testCase(14, function () {
var s = { toString: function() { return 123 } };checkEval(/\d/.test(s), "true");
});

;__ce.end(undefined);
