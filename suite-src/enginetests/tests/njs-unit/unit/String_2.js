/*---
description: njs unit::String_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var s = new String('αβ'); checkEval('one' in s, "false");
});

testCase(1, function () {
var s = new String('αβ'); s.one = 1; checkEval('1' in s, "true");
});

testCase(2, function () {
var s = new String('αβ'); s.one = 1; checkEval(1 in s, "true");
});

testCase(3, function () {
var s = new String('αβ'); s.one = 1; checkEval(2 in s, "false");
});

testCase(4, function () {
var s = new String('αβ'); checkEval(s[1], "β");
});

testCase(5, function () {
checkEval(Object.create(new String('αβ'))[1], "β");
});

testCase(8, function () {
var s = new String('αβ'); s[4] = 'ab'; checkEval(s[4], "ab");
});

testCase(9, function () {
checkEval(Object.create(new String('αβ')).length, "2");
});

testCase(10, function () {
var s = new String('αβ'); checkEval(s.valueOf()[1], "β");
});

testCase(11, function () {
var o = { toString: function() { return 'OK' } };checkEval(String(o), "OK");
});

testCase(12, function () {
var o = { toString: function() { return 'OK' } };checkEval(new String(o), "OK");
});

testCase(13, function () {
checkEval(typeof String('abc'), "string");
});

testCase(14, function () {
checkEval(typeof new String('abc'), "object");
});

;__ce.end(undefined);
