/*---
description: njs unit::Object_is_6
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Date.parse('2011-06'), "1306886400000");
});

testCase(1, function () {
checkEval(Date.parse('2011-06-24'), "1308873600000");
});

testCase(2, function () {
checkEval(Date.parse('2011-06-24T06'), "NaN");
});

testCase(3, function () {
checkEval(Date.parse('2011-06-24T06:'), "NaN");
});

testCase(4, function () {
checkEval(Date.parse('2011-06-24T06:01:'), "NaN");
});

testCase(5, function () {
checkEval(Date.parse('2011-06-24T06:01Z'), "1308895260000");
});

testCase(6, function () {
checkEval(Date.parse('2011-06-24T06:01:02:'), "NaN");
});

testCase(7, function () {
checkEval(Date.parse('2011-06-24T06:01:02Z'), "1308895262000");
});

testCase(8, function () {
checkEval(Date.parse('2011-06-24T06:01:02.Z'), "NaN");
});

testCase(9, function () {
checkEval(Date.parse('2011-06-24T06:01:02.6Z'), "1308895262600");
});

testCase(10, function () {
checkEval(Date.parse('2011-06-24T06:01:02.62Z'), "1308895262620");
});

testCase(11, function () {
checkEval(Date.parse('2011-06-24T06:01:02:625Z'), "NaN");
});

testCase(12, function () {
checkEval(Date.parse('2011-06-24T06:01:02.625Z'), "1308895262625");
});

testCase(13, function () {
checkEval(Date.parse('2011-06-24T06:01:02.625+00:00'), "1308895262625");
});

testCase(14, function () {
checkEval(Date.parse('2011-06-24T06:01:02.625+0000'), "1308895262625");
});

;__ce.end(undefined);
