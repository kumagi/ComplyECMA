/*---
description: njs unit::test_5
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(null === undefined, "false");
});

testCase(1, function () {
checkEval(null !== undefined, "true");
});

testCase(2, function () {
checkEval(null == undefined, "true");
});

testCase(3, function () {
checkEval(null != undefined, "false");
});

testCase(4, function () {
checkEval(null < undefined, "false");
});

testCase(5, function () {
checkEval(null > undefined, "false");
});

testCase(6, function () {
checkEval(null <= undefined, "false");
});

testCase(7, function () {
checkEval(null >= undefined, "false");
});

testCase(8, function () {
checkEval(null === false, "false");
});

testCase(9, function () {
checkEval(null !== false, "true");
});

testCase(10, function () {
checkEval(null != false, "true");
});

testCase(11, function () {
checkEval(null < false, "false");
});

testCase(12, function () {
checkEval(null > false, "false");
});

testCase(13, function () {
checkEval(null <= false, "true");
});

testCase(14, function () {
checkEval(null >= false, "true");
});

;__ce.end(undefined);
