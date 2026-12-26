/*---
description: jint TypedArrayIntegerConversionTests::NonIntegerElementTypesAreUnchanged
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(new Float64Array([1e20, -0])[0] + ',' + Object.is(new Float64Array([-0])[0], -0), "100000000000000000000,true");
});

testCase(1, function () {
checkEval(new BigInt64Array([2n ** 63n, 2n ** 64n + 5n]).join(','), "-9223372036854775808,5");
});

;__ce.end(undefined);
