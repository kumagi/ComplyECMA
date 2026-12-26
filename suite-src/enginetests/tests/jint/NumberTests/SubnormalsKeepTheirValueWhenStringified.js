/*---
description: jint NumberTests::SubnormalsKeepTheirValueWhenStringified
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String(Number.MIN_VALUE), "5e-324");
});

testCase(1, function () {
checkEval(String(-Number.MIN_VALUE), "-5e-324");
});

testCase(2, function () {
checkEval(JSON.stringify(Number.MIN_VALUE), "5e-324");
});

testCase(3, function () {
checkEval((Number.MIN_VALUE).toPrecision(), "5e-324");
});

testCase(4, function () {
checkEval((Number.MIN_VALUE).toPrecision(10), "4.940656458e-324");
});

testCase(5, function () {
checkEval(`${1e-323}`, "1e-323");
});

;__ce.end(undefined);
