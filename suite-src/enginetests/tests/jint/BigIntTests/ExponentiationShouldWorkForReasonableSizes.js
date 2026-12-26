/*---
description: jint BigIntTests::ExponentiationShouldWorkForReasonableSizes
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(2, function () {
checkEval(0n ** 1000000n, "0");
});

testCase(3, function () {
checkEval(1n ** 1000000n, "1");
});

testCase(4, function () {
checkEval((-1n) ** 1000001n, "-1");
});

;__ce.end(undefined);
