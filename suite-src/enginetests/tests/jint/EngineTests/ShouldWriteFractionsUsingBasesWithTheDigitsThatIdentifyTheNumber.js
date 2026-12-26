/*---
description: jint EngineTests::ShouldWriteFractionsUsingBasesWithTheDigitsThatIdentifyTheNumber
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
checkEval((1 / 3).toString(3), "0.1");
});

testCase(3, function () {
checkEval(Number.MIN_VALUE.toString(2).lastIndexOf('1'), "1075");
});

;__ce.end(undefined);
