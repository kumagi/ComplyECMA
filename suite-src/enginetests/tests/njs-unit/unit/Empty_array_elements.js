/*---
description: njs unit::Empty_array_elements
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([,,], ",");
});

testCase(1, function () {
checkEval([,,,], ",,");
});

testCase(2, function () {
checkEval([1,2,], "1,2");
});

testCase(3, function () {
checkEval([1,2,,3], "1,2,,3");
});

testCase(4, function () {
checkEval([,,].length, "2");
});

testCase(5, function () {
checkEval([,,,].length, "3");
});

testCase(6, function () {
checkEval([1,2,,3].length, "4");
});

testCase(7, function () {
var n = { toString: function() { return 1 } };   checkEval([1,2][n], "2");
});

testCase(8, function () {
var n = { toString: function() { return '1' } }; checkEval([1,2][n], "2");
});

testCase(9, function () {
var n = { toString: function() { return 1 }, valueOf:  function() { return 0 } };   checkEval([1,2][n], "2");
});

testCase(10, function () {
var n = { toString: function() { return 1.5 } };var a = [1,2]; a[1.5] = 5; checkEval(a[n], "5");
});

testCase(11, function () {
var n = { toString: function() { return 1.5 } };var a = [1,2]; a[n] = 5; checkEval(a[1.5], "5");
});

testCase(12, function () {
var n = { toString: function() { return '1.5' } };var a = [1,2]; a[1.5] = 5; checkEval(a[n], "5");
});

testCase(13, function () {
var n = { toString: function() { return '1.5' } };var a = [1,2]; a[n] = 5; checkEval(a[1.5], "5");
});

testCase(14, function () {
var n = { toString: function() { return 1.5 } };var a = [1,2]; a[1.5] = 5; checkEval(n in a, "true");
});

;__ce.end(undefined);
