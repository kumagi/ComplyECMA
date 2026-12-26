/*---
description: njs unit::Object_is_7
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Date.parse('2011-06-24T06:01:02.625+00:0'), "NaN");
});

testCase(1, function () {
checkEval(Date.parse('2011-06-24T06:01:02.625+00:'), "NaN");
});

testCase(2, function () {
checkEval(Date.parse('2011-06-24T06:01:02.625+00'), "NaN");
});

testCase(3, function () {
checkEval(Date.parse('2011-06-24T06:01:02.625+0'), "NaN");
});

testCase(4, function () {
checkEval(Date.parse('2011-06-24T06:01:02.625+'), "NaN");
});

testCase(5, function () {
checkEval(Date.parse('2011-06-24T06:01:02.625-01:15'), "1308899762625");
});

testCase(6, function () {
checkEval(Date.parse('2011-06-24T06:01:02.625-01:60'), "NaN");
});

testCase(7, function () {
checkEval(Date.parse('2011-06-24T06:01:02.625-25:59'), "NaN");
});

testCase(8, function () {
checkEval(Date.parse('2011-06-24T06:01:02.625+01:15'), "1308890762625");
});

testCase(9, function () {
checkEval(Date.parse('2011-06-24T06:01:02.625-23:59'), "1308981602625");
});

testCase(10, function () {
checkEval(Date.parse('2011-06-24T06:01:02.625+23:59'), "1308808922625");
});

testCase(11, function () {
checkEval(Date.parse('2011-06-24T06:01:02.6255Z'), "1308895262625");
});

testCase(12, function () {
checkEval(Date.parse('2011-06-24T06:01:02.62555Z'), "1308895262625");
});

testCase(13, function () {
checkEval(Date.parse('2011-06-24T06:01:02.625555Z'), "1308895262625");
});

testCase(14, function () {
checkEval(Date.parse('2011-06-24T06:01:02.6255555Z'), "1308895262625");
});

;__ce.end(undefined);
