/*---
description: njs unit::test_37
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = { toString: 2,          valueOf: function() { return 1 } };  checkEval(a, "1");
});

testCase(1, function () {
var a = { toString: function() { return [] },          valueOf: function() { return 1 } };  checkEval(a, "1");
});

testCase(2, function () {
var a = { toString: function() { return [] },          valueOf: function() { return 1 } };var o = {}; checkEval(o[a] = 'test', "test");
});

testCase(3, function () {
checkEval(({})[{}] = 'test', "test");
});

testCase(4, function () {
checkEval('абвгдеёжзийклмнопрстуфхцчшщъыьэюя'.charCodeAt(5), "1077");
});

testCase(5, function () {
checkEval('12345абвгдеёжзийклмнопрстуфхцчшщъыьэюя'.charCodeAt(35), "1101");
});

testCase(6, function () {
checkEval('12345абвгдеёжзийклмнопрстуфхцчшщъыьэюя'.substring(35), "эюя");
});

testCase(7, function () {
checkEval('abcdef'.substr(-5, 4).substring(3, 1).charAt(1), "d");
});

testCase(8, function () {
checkEval('abcdef'.substr(2, 4).charAt(2), "e");
});

testCase(9, function () {
var a = 'abcdef'.substr(2, 4).charAt(2).length; checkEval(a, "1");
});

testCase(10, function () {
var a = 'abcdef'.substr(2, 4).charAt(2) + '1234'; checkEval(a, "e1234");
});

testCase(11, function () {
var a = ('abcdef'.substr(2, 5 * 2 - 6).charAt(2) + '1234')         .length; checkEval(a, "5");
});

testCase(12, function () {
checkEval(String.fromCharCode('_').charCodeAt(0), "0");
});

testCase(13, function () {
checkThrows("RangeError", function () {
String.fromCodePoint('_')
});
});

testCase(14, function () {
checkEval(String.fromCharCode(65.14), "A");
});

;__ce.end(undefined);
