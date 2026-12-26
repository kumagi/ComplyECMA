/*---
description: jint RegExpEngineRegressionTests::SplitWithoutGroupsTakesMatchesInBatches
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.stringify('a;b;c'.split(/;/, 2)), "[\"a\",\"b\"]");
});

testCase(1, function () {
checkEval(String(('x;'.repeat(100)).split(/;/).length), "101");
});

testCase(2, function () {
checkEval(JSON.stringify('abc'.split(/x*/)), "[\"a\",\"b\",\"c\"]");
});

testCase(3, function () {
checkEval(JSON.stringify('a1b22c'.split(/\d*/)), "[\"a\",\"b\",\"c\"]");
});

testCase(4, function () {
checkEval(JSON.stringify('\u{1F600}a'.split(/(?:)/u)), "[\"\ud83d\ude00\",\"a\"]");
});

testCase(5, function () {
checkEval(JSON.stringify('ab'.split(/$/)), "[\"ab\"]");
});

testCase(6, function () {
checkEval(JSON.stringify(';a;'.split(/;/)), "[\"\",\"a\",\"\"]");
});

;__ce.end(undefined);
