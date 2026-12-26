/*---
description: njs unit::test_14
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = { valueOf: function() { return 1 } };checkEval(++a +' '+ a +' '+ typeof a, "2 2 number");
});

testCase(1, function () {
var a = { valueOf: function() { return '1' } };checkEval(++a +' '+ a +' '+ typeof a, "2 2 number");
});

testCase(2, function () {
var a = { valueOf: function() { return [1] } };checkEval(++a +' '+ a +' '+ typeof a, "NaN NaN number");
});

testCase(3, function () {
var a = { valueOf: function() { return {} } };checkEval(++a +' '+ a +' '+ typeof a, "NaN NaN number");
});

testCase(4, function () {
var a = 1;   checkEval(a = ++a, "2");
});

testCase(5, function () {
var a = '1'; checkEval(a = ++a, "2");
});

testCase(6, function () {
var a = [1]; checkEval(a = ++a, "2");
});

testCase(7, function () {
var a = {};  checkEval(a = ++a, "NaN");
});

testCase(8, function () {
var a = { valueOf: function() { return 1 } };   checkEval(a = ++a, "2");
});

testCase(9, function () {
var a = { valueOf: function() { return '1' } }; checkEval(a = ++a, "2");
});

testCase(10, function () {
var a = { valueOf: function() { return [1] } }; checkEval(a = ++a, "NaN");
});

testCase(11, function () {
var a = { valueOf: function() { return {} } };  checkEval(a = ++a, "NaN");
});

testCase(12, function () {
var a = 1;   var b = ++a; checkEval(a +' '+ b, "2 2");
});

testCase(13, function () {
var a = '1'; var b = ++a; checkEval(a +' '+ b, "2 2");
});

testCase(14, function () {
var a = [1]; var b = ++a; checkEval(a +' '+ b, "2 2");
});

;__ce.end(undefined);
