/*---
description: njs unit::global_this_8
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = Array(1,'two',3); checkEval(a, "1,two,3");
});

testCase(1, function () {
checkThrows("RangeError", function () {
var a = Array(-1)
});
});

testCase(2, function () {
checkThrows("RangeError", function () {
var a = Array(2.5)
});
});

testCase(3, function () {
checkThrows("RangeError", function () {
var a = Array(NaN)
});
});

testCase(4, function () {
checkThrows("RangeError", function () {
var a = Array(Infinity)
});
});

testCase(5, function () {
var a = Array(1111111111); a[1111111112] = 1; checkEval(a.length, "1111111113");
});

testCase(6, function () {
var a = Array(1111111111); a[1111111112] = 1; checkEval(a[1111111112], "1");
});

testCase(7, function () {
var a = Array(1111111111); a[1] = 2; a[1111111112] = 1; checkEval(Object.keys(a), "1,1111111112");
});

testCase(8, function () {
var a = Array(1111111111); a[1] = 2; a[1111111112] = 1; checkEval(Object.entries(a), "1,2,1111111112,1");
});

testCase(9, function () {
checkThrows("RangeError", function () {
var x = Array(2**32)
});
});

testCase(10, function () {
checkEval(evalText("var x = Array(2**28)"), "undefined");
});

testCase(11, function () {
Array.prototype[2] = -1; var x = [0,1,3]; x.length = 2; checkEval(x[2], "-1");
});

testCase(12, function () {
Array.prototype[1] = 1; var x = [0]; x.length = 2; checkEval(x[1], "1");
});

testCase(13, function () {
var a = new Array(4); Object.defineProperty(a, '0', {enumerable:false}); a[2] = 's';checkEval(Array.prototype.length, "0");
});

testCase(14, function () {
var a = new Array(3); checkEval(a, ",,");
});

;__ce.end(undefined);
