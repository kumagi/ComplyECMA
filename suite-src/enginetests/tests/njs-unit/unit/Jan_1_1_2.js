/*---
description: njs unit::Jan_1_1_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var d = new Date(2011, 5, 24, 18, 45); checkEval(d.getUTCFullYear(), "2011");
});

testCase(1, function () {
var d = new Date(2011, 5); checkEval(d.getMonth(), "5");
});

testCase(2, function () {
var d = new Date(2011, 6, 0, 0, 0, 0, -1); checkEval(d.getMonth(), "5");
});

testCase(3, function () {
var d = new Date(2011, 6, 31, 23, 59, 59, 999); checkEval(d.getMonth(), "6");
});

testCase(4, function () {
var d = new Date(2011, 6, 31, 23, 59, 59, 1000); checkEval(d.getMonth(), "7");
});

testCase(5, function () {
var d = new Date(2011, 5, 24, 18, 45); checkEval(d.getMonth(), "5");
});

testCase(6, function () {
var d = new Date(2011, 5, 24, 18, 45); checkEval(d.getUTCMonth(), "5");
});

testCase(7, function () {
var d = new Date(2011, 5, 24, 18, 45); checkEval(d.getDate(), "24");
});

testCase(9, function () {
var d = new Date(2011, 5, 24, 18, 45); checkEval(d.getDay(), "5");
});

testCase(11, function () {
var d = new Date(2011, 5, 24, 18, 45); checkEval(d.getHours(), "18");
});

testCase(13, function () {
var d = new Date(2011, 5, 24, 18, 45); checkEval(d.getMinutes(), "45");
});

testCase(14, function () {
var d = new Date(2011, 5, 24, 18, 45); checkEval(d.getUTCMinutes(), "45");
});

;__ce.end(undefined);
