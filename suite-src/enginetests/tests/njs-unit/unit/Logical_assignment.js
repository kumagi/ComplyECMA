/*---
description: njs unit::Logical_assignment
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = 0; a ||= 5; checkEval(a, "5");
});

testCase(1, function () {
var a = 1; a ||= 5; checkEval(a, "1");
});

testCase(2, function () {
var a = ''; a ||= 'x'; checkEval(a, "x");
});

testCase(3, function () {
var a = 'y'; a ||= 'x'; checkEval(a, "y");
});

testCase(4, function () {
var a = null; a ||= 42; checkEval(a, "42");
});

testCase(5, function () {
var a = undefined; checkEval(a ||= 1, "1");
});

testCase(6, function () {
var a = 1; var b = 0; a ||= (b = 2); checkEval(b, "0");
});

testCase(7, function () {
var a = 0; var b = 0; a ||= (b = 2); checkEval(b, "2");
});

testCase(8, function () {
var a = 1; a &&= 5; checkEval(a, "5");
});

testCase(9, function () {
var a = 0; a &&= 5; checkEval(a, "0");
});

testCase(10, function () {
var a = 'y'; a &&= 'x'; checkEval(a, "x");
});

testCase(11, function () {
var a = ''; a &&= 'x'; checkEval(a, "");
});

testCase(12, function () {
var a = 0; var b = 0; a &&= (b = 2); checkEval(b, "0");
});

testCase(13, function () {
var a = 1; var b = 0; a &&= (b = 2); checkEval(b, "2");
});

testCase(14, function () {
var o = {a: 0}; o.a ||= 5; checkEval(o.a, "5");
});

;__ce.end(undefined);
