/*---
description: njs unit::Jan_1_1_5
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var d = new Date(1308895323625); d.setUTCDate(10);checkEval(d.getTime(), "1307685723625");
});

testCase(2, function () {
var d = new Date(1308895323625); d.setUTCMonth(2, 10);checkEval(d.getTime(), "1299736923625");
});

testCase(3, function () {
var d = new Date(1308895323625); d.setMonth(2);checkEval(d.getTime(), "1300946523625");
});

testCase(4, function () {
var d = new Date(1308895323625); d.setMonth(2, undefined);checkEval(d.getTime(), "NaN");
});

testCase(5, function () {
var d = new Date(1308895323625); checkEval(d.setMonth(2, undefined), "NaN");
});

testCase(6, function () {
var d = new Date(1308895323625); d.setUTCMonth(2);checkEval(d.getTime(), "1300946523625");
});

testCase(8, function () {
var d = new Date(NaN); d.setFullYear(2010);checkEval(d.getTime() === (new Date(2010,0)).getTime(), "true");
});

testCase(9, function () {
var d = new Date(1308895323625);d.setUTCFullYear(2010, 2, 10); checkEval(d.getTime(), "1268200923625");
});

testCase(10, function () {
var d = new Date(1308895323625); d.setFullYear(2010, 2);checkEval(d.getTime(), "1269410523625");
});

testCase(11, function () {
var d = new Date(1308895323625); d.setUTCFullYear(2010, 2);checkEval(d.getTime(), "1269410523625");
});

testCase(12, function () {
var d = new Date(1308895323625); d.setFullYear(2010);checkEval(d.getTime(), "1277359323625");
});

testCase(13, function () {
var date = new Date(2016, 6, 7, 11, 36, 23, 2); checkEval(date.setFullYear(null) === new Date(-1, 18, 7, 11, 36, 23, 2).getTime(), "true");
});

testCase(14, function () {
var d = new Date(1308895323625); d.setUTCFullYear(2010);checkEval(d.getTime(), "1277359323625");
});

;__ce.end(undefined);
