/*---
description: njs unit::test_16
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = { valueOf: function() { return [1] } }; checkEval(a = a++, "NaN");
});

testCase(1, function () {
var a = { valueOf: function() { return {} } };  checkEval(a = a++, "NaN");
});

testCase(2, function () {
var a = 1;   var b = a++; checkEval(a +' '+ b, "2 1");
});

testCase(3, function () {
var a = '1'; var b = a++; checkEval(a +' '+ b, "2 1");
});

testCase(4, function () {
var a = [1]; var b = a++; checkEval(a +' '+ b, "2 1");
});

testCase(5, function () {
var a = {};  var b = a++; checkEval(a +' '+ b, "NaN NaN");
});

testCase(6, function () {
var a = { valueOf: function() { return 1 } };var b = a++; checkEval(a +' '+ b, "2 1");
});

testCase(7, function () {
var a = { valueOf: function() { return '1' } };var b = a++; checkEval(a +' '+ b, "2 1");
});

testCase(8, function () {
var a = { valueOf: function() { return [1] } };var b = a++; checkEval(a +' '+ b, "NaN NaN");
});

testCase(9, function () {
var a = { valueOf: function() { return {} } };var b = a++; checkEval(a +' '+ b, "NaN NaN");
});

testCase(10, function () {
var a = 0; a = a + a++; checkEval(a, "0");
});

testCase(11, function () {
var a = 0; a += a + a++; checkEval(a, "0");
});

testCase(12, function () {
var i = 1, arr = ['a', 'b'];arr[i] = arr[i] + arr[i++]; checkEval(arr, "a,bb");
});

testCase(13, function () {
var i = 1, arr = ['a', 'b'];arr[i] += arr[i] + arr[i++]; checkEval(arr, "a,bbb");
});

testCase(14, function () {
var a = 1;   checkEval(a = --a, "0");
});

;__ce.end(undefined);
