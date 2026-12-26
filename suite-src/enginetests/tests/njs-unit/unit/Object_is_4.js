/*---
description: njs unit::Object_is_4
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
checkEval((new Date('-000001-07-01T00:00Z')).toUTCString(), "Thu, 01 Jul -0001 00:00:00 GMT");
});

testCase(2, function () {
checkEval((new Date('-000012-07-01T00:00Z')).toUTCString(), "Fri, 01 Jul -0012 00:00:00 GMT");
});

testCase(3, function () {
checkEval((new Date('-000123-07-01T00:00Z')).toUTCString(), "Sun, 01 Jul -0123 00:00:00 GMT");
});

testCase(4, function () {
checkEval((new Date('-001234-07-01T00:00Z')).toUTCString(), "Fri, 01 Jul -1234 00:00:00 GMT");
});

testCase(5, function () {
checkEval((new Date('-012345-07-01T00:00Z')).toUTCString(), "Thu, 01 Jul -12345 00:00:00 GMT");
});

testCase(6, function () {
checkEval(new Date(NaN).toUTCString(), "Invalid Date");
});

testCase(7, function () {
var d = new Date(-62167219200000); checkEval(d.toISOString(), "0000-01-01T00:00:00.000Z");
});

testCase(8, function () {
var d = new Date(-62135596800000); checkEval(d.toISOString(), "0001-01-01T00:00:00.000Z");
});

testCase(9, function () {
var d = new Date(-62198755200000); checkEval(d.toISOString(), "-000001-01-01T00:00:00.000Z");
});

testCase(10, function () {
checkThrows("RangeError", function () {
new Date(NaN).toISOString()
});
});

testCase(11, function () {
checkEval(Date.UTC(2011, 5, 24, 6, 0), "1308895200000");
});

testCase(12, function () {
checkEval(Date.UTC({valueOf:()=>2011}, 5, 24, 6, 0), "1308895200000");
});

testCase(13, function () {
checkEval(Date.UTC(), "NaN");
});

testCase(14, function () {
checkEval(Date.UTC(Infinity), "NaN");
});

;__ce.end(undefined);
