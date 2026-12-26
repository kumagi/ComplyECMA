/*---
description: njs unit::Weird_things_4
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(new Number(1) == new String('1'), "false");
});

testCase(1, function () {
var a = Object; checkEval(a == Object, "true");
});

testCase(2, function () {
checkEval('1' == new Number(1), "true");
});

testCase(3, function () {
checkEval(new Number(null) + '', "0");
});

testCase(4, function () {
checkEval(new String('abc') == 'abc', "true");
});

testCase(5, function () {
checkEval(false == new String('0'), "true");
});

testCase(6, function () {
var a = { valueOf: function() { return 5 } };   checkEval(a == 5, "true");
});

testCase(7, function () {
var a = { valueOf: function() { return '5' } }; checkEval(a == 5, "true");
});

testCase(8, function () {
var a = { valueOf: function() { return '5' } }; checkEval(a == '5', "true");
});

testCase(9, function () {
var a = { valueOf: function() { return 5 } }; checkEval(a == '5', "true");
});

testCase(10, function () {
var a = { toString: function() { return true } }; checkEval('1' == a, "true");
});

testCase(11, function () {
var a = { valueOf: function() { return 'b' },          toString: function() { return 'a' } }; checkEval(a == 'a', "false");
});

;__ce.end(undefined);
