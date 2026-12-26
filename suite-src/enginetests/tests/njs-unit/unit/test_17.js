/*---
description: njs unit::test_17
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = '1'; checkEval(a = --a, "0");
});

testCase(1, function () {
var a = [1]; checkEval(a = --a, "0");
});

testCase(2, function () {
var a = {};  checkEval(a = --a, "NaN");
});

testCase(3, function () {
var a = { valueOf: function() { return 1} };   checkEval(a = --a, "0");
});

testCase(4, function () {
var a = { valueOf: function() { return '1'} }; checkEval(a = --a, "0");
});

testCase(5, function () {
var a = { valueOf: function() { return [1]} }; checkEval(a = --a, "NaN");
});

testCase(6, function () {
var a = { valueOf: function() { return {} } }; checkEval(a = --a, "NaN");
});

testCase(7, function () {
var a = 1;   var b = --a; checkEval(a +' '+ b, "0 0");
});

testCase(8, function () {
var a = '1'; var b = --a; checkEval(a +' '+ b, "0 0");
});

testCase(9, function () {
var a = [1]; var b = --a; checkEval(a +' '+ b, "0 0");
});

testCase(10, function () {
var a = {};  var b = --a; checkEval(a +' '+ b, "NaN NaN");
});

testCase(11, function () {
var a = { valueOf: function() { return 1 } };var b = --a; checkEval(a +' '+ b, "0 0");
});

testCase(12, function () {
var a = { valueOf: function() { return '1' } };var b = --a; checkEval(a +' '+ b, "0 0");
});

testCase(13, function () {
var a = { valueOf: function() { return [1] } };var b = --a; checkEval(a +' '+ b, "NaN NaN");
});

testCase(14, function () {
var a = { valueOf: function() { return {} } };var b = --a; checkEval(a +' '+ b, "NaN NaN");
});

;__ce.end(undefined);
