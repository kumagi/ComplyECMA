/*---
description: ssrlive/javascript builtin_functions::test_math_clz32
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Math.clz32(0), "32");
});

testCase(1, function () {
checkEval(Math.clz32(1), "31");
});

testCase(2, function () {
checkEval(Math.clz32(268435456), "3");
});

testCase(3, function () {
checkEval(Math.clz32(NaN), "32");
});

;__ce.end(undefined);
