/*---
description: njs unit::test_19
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = {};  var b = a--; checkEval(a +' '+ b, "NaN NaN");
});

testCase(1, function () {
var a = { valueOf: function() { return 1 } };var b = a--; checkEval(a +' '+ b, "0 1");
});

testCase(2, function () {
var a = { valueOf: function() { return '1' } };var b = a--; checkEval(a +' '+ b, "0 1");
});

testCase(3, function () {
var a = { valueOf: function() { return [1] } };var b = a--; checkEval(a +' '+ b, "NaN NaN");
});

testCase(4, function () {
var a = { valueOf: function() { return {} } };var b = a--; checkEval(a +' '+ b, "NaN NaN");
});

testCase(5, function () {
var a = 0; a = a + a--; checkEval(a, "0");
});

testCase(6, function () {
var a = 0; a += a + a--; checkEval(a, "0");
});

testCase(7, function () {
var i = 1, arr = ['a', 'b'];arr[i] = arr[i] + arr[i--]; checkEval(arr, "a,bb");
});

testCase(8, function () {
var i = 1, arr = ['a', 'b'];arr[i] += arr[i] + arr[i--]; checkEval(arr, "a,bbb");
});

testCase(9, function () {
var a, b; a = 2; b = ++a + ++a; checkEval(a + ' ' + b, "4 7");
});

testCase(10, function () {
var a, b; a = 2; b = a++ + a++; checkEval(a + ' ' + b, "4 5");
});

testCase(11, function () {
var a, b; a = b = 7; checkEval(a +' '+ b, "7 7");
});

testCase(12, function () {
var a, b, c; a = b = c = 5; checkEval(a +' '+ b +' '+ c, "5 5 5");
});

testCase(13, function () {
var a, b, c; a = b = (c = 5) + 2; checkEval(a +' '+ b +' '+ c, "7 7 5");
});

testCase(14, function () {
checkEval((1, 2 + 5, 3), "3");
});

;__ce.end(undefined);
