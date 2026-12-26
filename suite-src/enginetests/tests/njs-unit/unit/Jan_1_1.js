/*---
description: njs unit::Jan_1_1
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Date.parse('+000001-01-01T00:00:00.000Z'), "-62135596800000");
});

testCase(1, function () {
checkEval(Date.parse('+000000-03-02T00:00:00.000Z'), "-62161948800000");
});

testCase(2, function () {
checkEval(Date.parse('+000000-03-01T00:00:00.000Z'), "-62162035200000");
});

testCase(3, function () {
checkEval(Date.parse('+000000-02-29T00:00:00.000Z'), "-62162121600000");
});

testCase(4, function () {
checkEval(Date.parse('+000000-02-28T00:00:00.000Z'), "-62162208000000");
});

testCase(5, function () {
checkEval(Date.parse('+000000-01-01T00:00:00.000Z'), "-62167219200000");
});

testCase(6, function () {
checkEval(Date.parse('-000001-01-01T00:00:00.000Z'), "-62198755200000");
});

testCase(7, function () {
var d = new Date(); checkEval(d == Date.parse(d.toISOString()), "false");
});

testCase(8, function () {
var s = Date(); checkEval(s === Date(Date.parse(s)), "true");
});

testCase(9, function () {
var n = Date.now(); checkEval(n == new Date(n), "false");
});

testCase(10, function () {
var d = new Date(2011,0); checkEval(d.getFullYear(), "2011");
});

testCase(11, function () {
var d = new Date(2011, 0, 1, 0, 0, 0, -1); checkEval(d.getFullYear(), "2010");
});

testCase(12, function () {
var d = new Date(2011, 11, 31, 23, 59, 59, 999); checkEval(d.getFullYear(), "2011");
});

testCase(13, function () {
var d = new Date(2011, 11, 31, 23, 59, 59, 1000); checkEval(d.getFullYear(), "2012");
});

testCase(14, function () {
var d = new Date(2011, 5, 24, 18, 45); checkEval(d.getFullYear(), "2011");
});

;__ce.end(undefined);
