/*---
description: jint RegExpEngineRegressionTests::ThePositionMatcherNeedsNoFramesForALongRun
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(/"(?:[^"\\]|\\.)*"/.exec('"' + 'a'.repeat(2000000) + '"')[0].length, "2000002");
});

testCase(1, function () {
checkEval(/(a|b)*x/.exec('ab'.repeat(300000) + 'x')[0].length, "600001");
});

testCase(2, function () {
checkEval(/(?:a|a)*b/.exec('a'.repeat(600000) + 'b')[0].length, "600001");
});

;__ce.end(undefined);
