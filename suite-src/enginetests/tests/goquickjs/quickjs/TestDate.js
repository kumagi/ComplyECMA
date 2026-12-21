/*---
description: go-quickjs TestDate
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(new Date(0).getTime(), "0");
});

testCase(1, function () {
checkEval(new Date(0).toISOString(), "1970-01-01T00:00:00.000Z");
});

testCase(2, function () {
checkEval(new Date("2024-03-15T10:30:00Z").toISOString(), "2024-03-15T10:30:00.000Z");
});

testCase(3, function () {
checkEval(new Date(Date.UTC(2024, 2, 15)).toISOString(), "2024-03-15T00:00:00.000Z");
});

testCase(4, function () {
checkEval(new Date(Date.UTC(2024,0,1)).getUTCMonth(), "0");
});

testCase(5, function () {
checkEval(new Date(Date.UTC(2024,0,15)).getUTCDate(), "15");
});

testCase(6, function () {
checkEval(new Date(Date.UTC(2020,0,1)).getUTCDay(), "3");
});

testCase(7, function () {
checkEval(new Date(Date.UTC(2024,11,32)).toISOString(), "2025-01-01T00:00:00.000Z");
});

testCase(8, function () {
checkEval(new Date("nonsense").getTime(), "NaN");
});

testCase(9, function () {
checkEval(String(new Date("nonsense")), "Invalid Date");
});

testCase(10, function () {
checkEval(Date.parse("2024-01-01T00:00:00Z"), "1704067200000");
});

testCase(11, function () {
const d = new Date(0); d.setUTCFullYear(2000); checkEval(d.getUTCFullYear(), "2000");
});

testCase(12, function () {
checkEval(JSON.stringify({d: new Date(0)}), "{\"d\":\"1970-01-01T00:00:00.000Z\"}");
});

testCase(13, function () {
checkEval(new Date(0) - 0, "0");
});

testCase(14, function () {
checkEval(typeof (new Date(0) + ""), "string");
});

testCase(15, function () {
checkEval(Object.prototype.toString.call(new Date()), "[object Date]");
});

;__ce.end(undefined);
