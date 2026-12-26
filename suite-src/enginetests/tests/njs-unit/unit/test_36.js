/*---
description: njs unit::test_36
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('abcdef'['-1'], "undefined");
});

testCase(1, function () {
checkEval('abcdef'['01'], "undefined");
});

testCase(2, function () {
checkEval('abcdef'['0x01'], "undefined");
});

testCase(3, function () {
var a = 'abcdef', b = 1 + 2; checkEval(a[b], "d");
});

testCase(4, function () {
checkEval('abc'.toString(), "abc");
});

testCase(5, function () {
checkEval(''.toString.call('abc'), "abc");
});

testCase(6, function () {
checkEval(String.prototype.toString.call('abc'), "abc");
});

testCase(7, function () {
checkEval(String.prototype.toString.call(new String('abc')), "abc");
});

testCase(8, function () {
checkThrows("TypeError", function () {
String.prototype.toString.call(1)
});
});

testCase(9, function () {
checkEval('abc'.valueOf(), "abc");
});

testCase(10, function () {
var n = { toString: function() { return 1 } };   checkEval('12'[n], "2");
});

testCase(11, function () {
var n = { toString: function() { return '1' } }; checkEval('12'[n], "2");
});

testCase(12, function () {
var n = { toString: function() { return 1 }, valueOf:  function() { return 0 } };   checkEval('12'[n], "2");
});

testCase(13, function () {
var a = { toString: function() { return 1 } }; checkEval(a, "1");
});

testCase(14, function () {
var a = { valueOf: function() { return 1 } };  checkEval(a, "[object Object]");
});

;__ce.end(undefined);
