/*---
description: njs unit::test_34
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('abc'.charAt(true), "b");
});

testCase(1, function () {
checkEval('abc'.charAt(NaN), "a");
});

testCase(2, function () {
checkEval('abc'.charAt(Infinity), "");
});

testCase(3, function () {
checkEval('abc'.charAt(-Infinity), "");
});

testCase(4, function () {
var o = { valueOf: function() {return 2} };checkEval('abc'.charAt(o), "c");
});

testCase(5, function () {
var o = { toString: function() {return '2'} };checkEval('abc'.charAt(o), "c");
});

testCase(6, function () {
checkEval('abc'.charCodeAt(1 + 1), "99");
});

testCase(7, function () {
checkEval('abc'.charCodeAt(3), "NaN");
});

testCase(8, function () {
checkEval('abc'.charCodeAt(undefined), "97");
});

testCase(9, function () {
checkEval(''.codePointAt(1), "undefined");
});

testCase(10, function () {
checkEval('abc'.codePointAt(3), "undefined");
});

testCase(11, function () {
checkEval('a'.codePointAt(-1), "undefined");
});

testCase(12, function () {
checkEval('a'.codePointAt(Infinity), "undefined");
});

testCase(13, function () {
checkEval('a'.codePointAt(-Infinity), "undefined");
});

testCase(14, function () {
checkEval('аб'.codePointAt(2), "undefined");
});

;__ce.end(undefined);
