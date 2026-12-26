/*---
description: jint BigIntTests::FixedWidthBigIntOperationsWrapAroundTheWidth_2
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(BigInt.asUintN(8, -257n), "255");
});

testCase(1, function () {
checkEval(BigInt.asUintN(0, 5n), "0");
});

testCase(2, function () {
checkEval(BigInt.asUintN(0, -5n), "0");
});

testCase(3, function () {
checkEval(BigInt.asUintN(1000000, -1n).toString(16).length, "250000");
});

;__ce.end(undefined);
