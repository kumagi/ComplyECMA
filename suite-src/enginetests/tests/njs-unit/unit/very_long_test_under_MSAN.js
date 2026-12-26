/*---
description: njs unit::very_long_test_under_MSAN
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = [], code;for (code = 0; code <= 1114111; code++) {    var ws = String.fromCodePoint(code);    if ((ws + '-' + ws).trim() === '-')        a.push(code);} checkEval(a, "9,10,11,12,13,32,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8232,8233,8239,8287,12288,65279");
});

testCase(1, function () {
checkEval('abcdefgh'.search(), "0");
});

testCase(2, function () {
checkEval('abcdefgh'.search(''), "0");
});

testCase(3, function () {
checkEval('abcdefgh'.search(undefined), "0");
});

testCase(4, function () {
checkEval('abcdefgh'.search(/def/), "3");
});

testCase(5, function () {
checkEval('abcdefgh'.search('def'), "3");
});

testCase(6, function () {
checkEval('123456'.search('45'), "3");
});

testCase(7, function () {
checkEval('123456'.search(45), "3");
});

testCase(8, function () {
checkEval('123456'.search(String(45)), "3");
});

testCase(9, function () {
checkEval('123456'.search(Number('45')), "3");
});

testCase(10, function () {
var r = { toString: function() { return '45' } };checkEval('123456'.search(r), "3");
});

testCase(11, function () {
var r = { toString: function() { return 45 } };checkEval('123456'.search(r), "3");
});

testCase(12, function () {
checkThrows("TypeError", function () {
var r = { toString: function() { return /45/ } };'123456'.search(r)
});
});

testCase(13, function () {
var r = { toString: function() { return /34/ },          valueOf:  function() { return 45 } };checkEval('123456'.search(r), "3");
});

testCase(14, function () {
checkEval('abc'.replace(), "abc");
});

;__ce.end(undefined);
