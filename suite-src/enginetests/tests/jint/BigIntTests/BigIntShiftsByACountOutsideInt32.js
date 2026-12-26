/*---
description: jint BigIntTests::BigIntShiftsByACountOutsideInt32
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(1n >> (2n ** 32n), "0");
});

testCase(1, function () {
checkEval(-1n >> (2n ** 32n), "-1");
});

testCase(2, function () {
checkEval(-5n >> (2n ** 64n), "-1");
});

testCase(3, function () {
checkEval(1n << -(2n ** 32n), "0");
});

testCase(4, function () {
checkEval(-1n << -(2n ** 32n), "-1");
});

testCase(5, function () {
checkEval(0n << (2n ** 32n), "0");
});

testCase(6, function () {
checkEval(0n >> -(2n ** 32n), "0");
});

testCase(7, function () {
checkEval(1n >> 2147483647n, "0");
});

testCase(8, function () {
checkEval(-1n >> 2147483647n, "-1");
});

testCase(9, function () {
checkEval(5n << -2147483648n, "0");
});

testCase(10, function () {
checkEval(-5n << -2147483648n, "-1");
});

testCase(11, function () {
let x = 1n; x >>= 2n ** 32n; checkEval(x, "0");
});

testCase(12, function () {
let x = -1n; x <<= -(2n ** 32n); checkEval(x, "-1");
});

;__ce.end(undefined);
