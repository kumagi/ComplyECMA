/*---
description: go-quickjs TestDateComponentArithmetic
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String(Date.UTC(1970, 0, 1, 80063993375, 29, 1, -288230376151711740)), "29312");
});

testCase(1, function () {
checkEval(String(Date.UTC(1970, 0, 213503982336, 0, 0, 0, -18446744073709552000)), "34447360");
});

testCase(2, function () {
checkEval(String(Date.UTC(1970, 0, 1)), "0");
});

testCase(3, function () {
checkEval(String(Date.UTC(2020, 0, 1)), "1577836800000");
});

testCase(4, function () {
checkEval(String(Date.UTC(1969, 11, 31, 23, 59, 59, 999)), "-1");
});

testCase(5, function () {
checkEval(String(Date.UTC(2020, 13, 1)), "1612137600000");
});

testCase(6, function () {
checkEval(String(Date.UTC(2020, 0, 0)), "1577750400000");
});

testCase(7, function () {
checkEval(String(Date.UTC(98, 0, 1)), "883612800000");
});

testCase(8, function () {
checkEval(String(Date.UTC(275760, 8, 13)), "8640000000000000");
});

testCase(9, function () {
checkEval(String(Date.UTC(275760, 8, 14)), "NaN");
});

testCase(10, function () {
checkEval(String(Date.UTC(-271821, 3, 20)), "-8640000000000000");
});

testCase(11, function () {
checkEval(String(Date.UTC(2020, 0, 1, Infinity)), "NaN");
});

testCase(12, function () {
checkEval(String(Date.UTC(NaN, 0)), "NaN");
});

testCase(13, function () {
var d = new Date(2020, 5, 15, 12, 30);
		  checkEval([d.getFullYear(), d.getMonth(), d.getDate(), d.getHours(), d.getMinutes()].join(","), "2020,5,15,12,30");
});

testCase(14, function () {
var d = new Date(2024, 1, 29); checkEval([d.getMonth(), d.getDate()].join(","), "1,29");
});

testCase(15, function () {
checkEval(new Date(Date.UTC(2020, 5, 15, 12, 30)).toISOString(), "2020-06-15T12:30:00.000Z");
});

;__ce.end(undefined);
