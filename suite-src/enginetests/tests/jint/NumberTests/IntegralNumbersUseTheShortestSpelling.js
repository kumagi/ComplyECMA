/*---
description: jint NumberTests::IntegralNumbersUseTheShortestSpelling
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.stringify([2 ** 60, 0xFFFFFFFFFFFFF8]), "[1152921504606847000,72057594037927930]");
});

testCase(1, function () {
checkEval(String(9007199254740991), "9007199254740991");
});

testCase(2, function () {
checkEval(String(-9007199254740991), "-9007199254740991");
});

testCase(3, function () {
checkEval(String(-0), "0");
});

;__ce.end(undefined);
