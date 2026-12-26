/*---
description: jint EngineTests::ShouldEvaluateUnescape_2
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(unescape('%0%5a00'), "%0Z00");
});

testCase(1, function () {
checkEval(unescape('%0%5A00'), "%0Z00");
});

testCase(2, function () {
checkEval(unescape('%0%5b00'), "%0[00");
});

testCase(3, function () {
checkEval(unescape('%0%5B00'), "%0[00");
});

testCase(4, function () {
checkEval(unescape('%0%5e00'), "%0^00");
});

testCase(5, function () {
checkEval(unescape('%0%5E00'), "%0^00");
});

testCase(6, function () {
checkEval(unescape('%0%5f00'), "%0_00");
});

testCase(7, function () {
checkEval(unescape('%0%5F00'), "%0_00");
});

testCase(8, function () {
checkEval(unescape('%0%6000'), "%0`00");
});

testCase(9, function () {
checkEval(unescape('%0%6100'), "%0a00");
});

testCase(10, function () {
checkEval(unescape('%0%7a00'), "%0z00");
});

testCase(11, function () {
checkEval(unescape('%0%7A00'), "%0z00");
});

testCase(12, function () {
checkEval(unescape('%0%7b00'), "%0{00");
});

testCase(13, function () {
checkEval(unescape('%0%7B00'), "%0{00");
});

;__ce.end(undefined);
