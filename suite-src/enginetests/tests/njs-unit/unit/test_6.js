/*---
description: njs unit::test_6
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(null === true, "false");
});

testCase(1, function () {
checkEval(null !== true, "true");
});

testCase(2, function () {
checkEval(null == true, "false");
});

testCase(3, function () {
checkEval(null != true, "true");
});

testCase(4, function () {
checkEval(null < true, "true");
});

testCase(5, function () {
checkEval(null > true, "false");
});

testCase(6, function () {
checkEval(null <= true, "true");
});

testCase(7, function () {
checkEval(null >= true, "false");
});

testCase(8, function () {
checkEval(Infinity === Infinity, "true");
});

testCase(9, function () {
checkEval(Infinity !== Infinity, "false");
});

testCase(10, function () {
checkEval(Infinity != Infinity, "false");
});

testCase(11, function () {
checkEval(Infinity < Infinity, "false");
});

testCase(12, function () {
checkEval(Infinity > Infinity, "false");
});

testCase(13, function () {
checkEval(Infinity <= Infinity, "true");
});

testCase(14, function () {
checkEval(Infinity >= Infinity, "true");
});

;__ce.end(undefined);
