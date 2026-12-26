/*---
description: jint BigIntTests::BigIntLeftShiftsUpToTheMaximumBigIntSize
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((1n << 999999n) >> 999999n, "1");
});

testCase(1, function () {
checkEval((-3n << 999998n) >> 999998n, "-3");
});

testCase(2, function () {
checkEval(0n << 2147483647n, "0");
});

testCase(3, function () {
checkEval(0n << (2n ** 64n), "0");
});

testCase(4, function () {
let x = 0n; x <<= 2147483647n; checkEval(x, "0");
});

;__ce.end(undefined);
