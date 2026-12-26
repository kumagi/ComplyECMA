/*---
description: jint EngineTests::ShouldEvaluateUnescape
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(unescape('%0%2900'), "%0)00");
});

testCase(1, function () {
checkEval(unescape('%0%2a00'), "%0*00");
});

testCase(2, function () {
checkEval(unescape('%0%2A00'), "%0*00");
});

testCase(3, function () {
checkEval(unescape('%0%2b00'), "%0+00");
});

testCase(4, function () {
checkEval(unescape('%0%2B00'), "%0+00");
});

testCase(5, function () {
checkEval(unescape('%0%2c00'), "%0,00");
});

testCase(6, function () {
checkEval(unescape('%0%2C00'), "%0,00");
});

testCase(7, function () {
checkEval(unescape('%0%2d00'), "%0-00");
});

testCase(8, function () {
checkEval(unescape('%0%2D00'), "%0-00");
});

testCase(9, function () {
checkEval(unescape('%0%3900'), "%0900");
});

testCase(10, function () {
checkEval(unescape('%0%3a00'), "%0:00");
});

testCase(11, function () {
checkEval(unescape('%0%3A00'), "%0:00");
});

testCase(12, function () {
checkEval(unescape('%0%3f00'), "%0?00");
});

testCase(13, function () {
checkEval(unescape('%0%3F00'), "%0?00");
});

testCase(14, function () {
checkEval(unescape('%0%4000'), "%0@00");
});

;__ce.end(undefined);
