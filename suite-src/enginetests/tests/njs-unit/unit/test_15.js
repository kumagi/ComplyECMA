/*---
description: njs unit::test_15
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = {};  var b = ++a; checkEval(a +' '+ b, "NaN NaN");
});

testCase(1, function () {
var a = { valueOf: function() { return 1 } };var b = ++a; checkEval(a +' '+ b, "2 2");
});

testCase(2, function () {
var a = { valueOf: function() { return '1' } };var b = ++a; checkEval(a +' '+ b, "2 2");
});

testCase(3, function () {
var a = { valueOf: function() { return [1] } };var b = ++a; checkEval(a +' '+ b, "NaN NaN");
});

testCase(4, function () {
var a = { valueOf: function() { return {} } };var b = ++a; checkEval(a +' '+ b, "NaN NaN");
});

testCase(5, function () {
var a = 0; a = a + ++a; checkEval(a, "1");
});

testCase(6, function () {
var a = 0; a += a + ++a; checkEval(a, "1");
});

testCase(7, function () {
var i = 0, arr = ['a', 'b'];arr[i] = arr[i] + arr[++i]; checkEval(arr, "ab,b");
});

testCase(8, function () {
var i = 0, arr = ['a', 'b'];arr[i] += arr[i] + arr[++i]; checkEval(arr, "aab,b");
});

testCase(9, function () {
var a = 1;   checkEval(a = a++, "1");
});

testCase(10, function () {
var a = '1'; checkEval(a = a++, "1");
});

testCase(11, function () {
var a = [1]; checkEval(a = a++, "1");
});

testCase(12, function () {
var a = {};  checkEval(a = a++, "NaN");
});

testCase(13, function () {
var a = { valueOf: function() { return 1 } };   checkEval(a = a++, "1");
});

testCase(14, function () {
var a = { valueOf: function() { return '1' } }; checkEval(a = a++, "1");
});

;__ce.end(undefined);
