/*---
description: jint StringToBigIntTests::RelationalComparisonReadsTheSignToo
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(12n < '+13', "true");
});

testCase(1, function () {
checkEval(12n < '+11', "false");
});

testCase(2, function () {
checkEval('+11' < 12n, "true");
});

testCase(3, function () {
checkEval('+13' < 12n, "false");
});

testCase(4, function () {
checkEval(12n < '+0x1f', "false");
});

;__ce.end(undefined);
