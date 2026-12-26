/*---
description: jint BigIntTests::FixedWidthBigIntOperationsWrapAroundTheWidth
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(BigInt.asIntN(8, 127n), "127");
});

testCase(1, function () {
checkEval(BigInt.asIntN(8, 128n), "-128");
});

testCase(2, function () {
checkEval(BigInt.asIntN(8, 255n), "-1");
});

testCase(3, function () {
checkEval(BigInt.asIntN(8, 256n), "0");
});

testCase(4, function () {
checkEval(BigInt.asIntN(8, -128n), "-128");
});

testCase(5, function () {
checkEval(BigInt.asIntN(8, -129n), "127");
});

testCase(6, function () {
checkEval(BigInt.asIntN(1, 1n), "-1");
});

testCase(7, function () {
checkEval(BigInt.asIntN(1, -1n), "-1");
});

testCase(8, function () {
checkEval(BigInt.asIntN(0, 5n), "0");
});

testCase(9, function () {
checkEval(BigInt.asIntN(0, -5n), "0");
});

testCase(10, function () {
checkEval(BigInt.asUintN(8, 255n), "255");
});

testCase(11, function () {
checkEval(BigInt.asUintN(8, 256n), "0");
});

testCase(12, function () {
checkEval(BigInt.asUintN(8, 257n), "1");
});

testCase(13, function () {
checkEval(BigInt.asUintN(8, -1n), "255");
});

testCase(14, function () {
checkEval(BigInt.asUintN(8, -256n), "0");
});

;__ce.end(undefined);
