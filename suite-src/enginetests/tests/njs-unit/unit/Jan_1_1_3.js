/*---
description: njs unit::Jan_1_1_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var d = new Date(2011, 5, 24, 18, 45, 12);checkEval(d.getSeconds(), "12");
});

testCase(1, function () {
var d = new Date(2011, 5, 24, 18, 45, 12);checkEval(d.getUTCSeconds(), "12");
});

testCase(2, function () {
var d = new Date(2011, 5, 24, 18, 45, 12, 625);checkEval(d.getMilliseconds(), "625");
});

testCase(3, function () {
var d = new Date(2011, 5, 24, 18, 45, 12, 625);checkEval(d.getUTCMilliseconds(), "625");
});

testCase(5, function () {
var d = new Date(); d.setTime(1308895200000); checkEval(d.getTime(), "1308895200000");
});

testCase(6, function () {
var d = new Date(); d.setTime(); checkEval(d.getTime(), "NaN");
});

testCase(7, function () {
var d = new Date(); d.setTime(Infinity); checkEval(d.getTime(), "NaN");
});

testCase(8, function () {
var d = new Date(); d.setTime(8.64e15 +1); checkEval(d.getTime(), "NaN");
});

testCase(9, function () {
var d = new Date(NaN); d.setTime(0); checkEval(d.getTime(), "0");
});

testCase(10, function () {
var d = new Date(); d.setTime(8.64e15); checkEval(d.getTime(), "8640000000000000");
});

testCase(11, function () {
var d = new Date(1308895201625); d.setMilliseconds(5003);checkEval(d.getTime(), "1308895206003");
});

testCase(12, function () {
var d = new Date(1308895201625); d.setSeconds(2, 5003);checkEval(d.getTime(), "1308895207003");
});

testCase(13, function () {
var d = new Date(1308895201625); d.setSeconds(2);checkEval(d.getTime(), "1308895202625");
});

testCase(14, function () {
var d = new Date(1308895323625); d.setMinutes(3, 2, 5003);checkEval(d.getTime(), "1308895387003");
});

;__ce.end(undefined);
