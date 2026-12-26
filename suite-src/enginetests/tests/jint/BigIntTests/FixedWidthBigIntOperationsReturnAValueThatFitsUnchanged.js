/*---
description: jint BigIntTests::FixedWidthBigIntOperationsReturnAValueThatFitsUnchanged
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(BigInt.asIntN(2147483648, 1n), "1");
});

testCase(1, function () {
checkEval(BigInt.asUintN(2147483648, 1n), "1");
});

testCase(2, function () {
checkEval(BigInt.asIntN(2 ** 31 - 1, 5n), "5");
});

testCase(3, function () {
checkEval(BigInt.asIntN(2 ** 31 - 1, -5n), "-5");
});

testCase(4, function () {
checkEval(BigInt.asUintN(2 ** 31 - 1, 5n), "5");
});

testCase(5, function () {
checkEval(BigInt.asUintN(2 ** 31 - 2, 5n), "5");
});

testCase(6, function () {
checkEval(BigInt.asIntN(2 ** 53 - 1, -5n), "-5");
});

testCase(7, function () {
checkEval(BigInt.asUintN(2 ** 53 - 1, 5n), "5");
});

;__ce.end(undefined);
