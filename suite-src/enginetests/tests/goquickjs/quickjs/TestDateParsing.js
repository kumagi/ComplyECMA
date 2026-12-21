/*---
description: go-quickjs TestDateParsing
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var d = new Date(0); checkEval(String(Date.parse(d.toString())), "0");
});

testCase(1, function () {
var d = new Date(1234567890000); checkEval(String(Date.parse(d.toString())), "1234567890000");
});

testCase(2, function () {
var d = new Date(0); checkEval(String(Date.parse(d.toUTCString())), "0");
});

testCase(3, function () {
var d = new Date(1234567890123); checkEval(String(Date.parse(d.toISOString())), "1234567890123");
});

testCase(4, function () {
checkEval([Date.parse("Thu, 01 Jan 1970 00:00:01 GMT"),
		   Date.parse("Thu, 01 Jan 1970 00:00:02 GMT (" + "x".repeat(80) + ")"),
		   Date.parse("Thu, 01 Jan 1970 00:00:03 GMT (Zeit é)"),
		   Date.parse("1970-01-01T00:00:04Z"), Date.parse("nonsense")].join(), "1000,2000,3000,4000,NaN");
});

testCase(5, function () {
checkEval(String(Date.parse(new Date(-8640000000000000).toISOString())), "-8640000000000000");
});

testCase(6, function () {
checkEval(String(Date.parse(new Date(8640000000000000).toISOString())), "8640000000000000");
});

testCase(7, function () {
checkEval(new Date(Date.parse("+020000-02-29T00:00:00.000Z")).toISOString(), "+020000-02-29T00:00:00.000Z");
});

testCase(8, function () {
checkEval(new Date("-000001-07-01T00:00Z").toString().split(" ")[3], "-0001");
});

testCase(9, function () {
checkEval(String(Date.parse("-000000-03-31T00:45Z")), "NaN");
});

testCase(10, function () {
var d = new Date(0); checkEval(String(new Date(d).valueOf()), "0");
});

testCase(11, function () {
var d = new Date(1234567890123); checkEval(String(new Date(d).valueOf()), "1234567890123");
});

testCase(12, function () {
var d = new Date(NaN); d.setFullYear(2016, 0, 1)
		  checkEval(String(d.valueOf() === new Date(2016, 0, 1).valueOf()), "true");
});

testCase(13, function () {
var d = new Date(NaN); d.setMonth(3); checkEval(String(d.valueOf()), "NaN");
});

testCase(14, function () {
checkEval((0, eval)("try { new Date()[Symbol.toPrimitive](Object(\"number\")) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(15, function () {
checkEval((0, eval)("try { new Date()[Symbol.toPrimitive](\"String\") } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(16, function () {
checkEval(String(new Date(0)[Symbol.toPrimitive]("number")), "0");
});

testCase(17, function () {
var d = new Date(1899, 11); checkEval(String(d.valueOf() - d.getTimezoneOffset() * 60000), "-2211667200000");
});

;__ce.end(undefined);
