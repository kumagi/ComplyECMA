/*---
description: jint StringToBigIntTests::LooseEqualityReadsTheSignToo
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(12n == '+12', "true");
});

testCase(1, function () {
checkEval('+12' == 12n, "true");
});

testCase(2, function () {
checkEval(-12n == '-12', "true");
});

testCase(3, function () {
checkEval(12n == '+13', "false");
});

testCase(4, function () {
checkEval(12n == '+0x0c', "false");
});

testCase(5, function () {
checkEval(0n == '+0', "true");
});

;__ce.end(undefined);
