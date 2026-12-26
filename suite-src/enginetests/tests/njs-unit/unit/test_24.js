/*---
description: njs unit::test_24
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
var a = {}; a.b = 1; checkEval(a.b, "1");
});

testCase(2, function () {
var a = {}; a.b = 1; checkEval(a.b += 2, "3");
});

testCase(3, function () {
var a = {}; a.b = 1; checkEval(a.b += a.b, "2");
});

testCase(4, function () {
var a = {}; a.b = 1; var x = {}; x.b = 3; checkEval(a.b += (x.b = 2), "3");
});

testCase(5, function () {
var a = {}; a.b = 1; checkEval(a.b += (a.b = 2), "3");
});

testCase(6, function () {
var a = {}; checkEval(a.b += 1, "NaN");
});

testCase(7, function () {
var a = 1; var b = 2; checkEval(a = b += 1, "3");
});

testCase(8, function () {
var a = 1; var b = { x:2 }; checkEval(a = b.x += 1, "3");
});

testCase(9, function () {
var a = 1; var b = { x:2 }; checkEval(a = b.x += (a = 1), "3");
});

testCase(10, function () {
var o = {true:1}; o[true] += 1; checkEval(o.true, "2");
});

testCase(11, function () {
var o = {false:1}; o[false] += 1; checkEval(o.false, "2");
});

testCase(12, function () {
var o = {undefined:1}; o[undefined] += 1; checkEval(o.undefined, "2");
});

testCase(13, function () {
var o = {'5':1}; o[5] += 1; checkEval(o[5], "2");
});

testCase(14, function () {
var o = {a:1}; o[{toString:()=>'a'}] += 1; checkEval(o.a, "2");
});

;__ce.end(undefined);
