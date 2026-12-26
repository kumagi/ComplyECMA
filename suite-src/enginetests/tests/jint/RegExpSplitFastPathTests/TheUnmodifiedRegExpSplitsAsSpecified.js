/*---
description: jint RegExpSplitFastPathTests::TheUnmodifiedRegExpSplitsAsSpecified
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.stringify(''.split(/x/)), "[\"\"]");
});

testCase(1, function () {
checkEval(JSON.stringify(''.split(/(?:)/)), "[]");
});

testCase(2, function () {
checkEval(JSON.stringify(''.split(/x*/)), "[]");
});

testCase(3, function () {
checkEval(JSON.stringify(''.split(/x/, 0)), "[]");
});

testCase(4, function () {
checkEval(JSON.stringify(',a,'.split(/,/)), "[\"\",\"a\",\"\"]");
});

testCase(5, function () {
checkEval(JSON.stringify('a,,b'.split(/,/)), "[\"a\",\"\",\"b\"]");
});

;__ce.end(undefined);
