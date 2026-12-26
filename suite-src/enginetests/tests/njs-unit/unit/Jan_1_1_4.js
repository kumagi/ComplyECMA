/*---
description: njs unit::Jan_1_1_4
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var d = new Date(1308895323625); d.setMinutes(3, 2);checkEval(d.getTime(), "1308895382625");
});

testCase(1, function () {
var d = new Date(1308895323625); d.setMinutes(3);checkEval(d.getTime(), "1308895383625");
});

testCase(2, function () {
var d = new Date(1308895323625); d.setUTCMinutes(3, 2, 5003);checkEval(d.getTime(), "1308895387003");
});

testCase(3, function () {
var d = new Date(1308895323625); d.setUTCMinutes(3, 2, 5003, 111111);checkEval(d.getTime(), "1308895387003");
});

testCase(4, function () {
var d = new Date(1308895323625); d.setUTCMinutes(3, 2);checkEval(d.getTime(), "1308895382625");
});

testCase(5, function () {
var d = new Date(1308895323625); d.setUTCMinutes(3);checkEval(d.getTime(), "1308895383625");
});

testCase(10, function () {
var d = new Date(1308895323625);d.setUTCHours(20, 3, 2, 5003); checkEval(d.getTime(), "1308945787003");
});

testCase(11, function () {
var d = new Date(1308895323625); d.setUTCHours(20, 3, 2);checkEval(d.getTime(), "1308945782625");
});

testCase(12, function () {
var d = new Date(1308895323625); d.setUTCHours(20, 3);checkEval(d.getTime(), "1308945783625");
});

testCase(13, function () {
var d = new Date(1308895323625); d.setUTCHours(20);checkEval(d.getTime(), "1308945723625");
});

;__ce.end(undefined);
