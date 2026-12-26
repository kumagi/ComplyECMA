/*---
description: ssrlive/javascript number_tests::test_bitwise_compound_assignments
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
let a = 5; a &= 3; checkEval(a, "1");
});

testCase(1, function () {
let b = 5; b |= 3; checkEval(b, "7");
});

testCase(2, function () {
let c = 5; c ^= 3; checkEval(c, "6");
});

testCase(3, function () {
let d = 5; d <<= 1; checkEval(d, "10");
});

testCase(4, function () {
let e = 5; e >>= 1; checkEval(e, "2");
});

testCase(5, function () {
let f = -5; f >>>= 1; checkEval(f, "2147483645");
});

;__ce.end(undefined);
