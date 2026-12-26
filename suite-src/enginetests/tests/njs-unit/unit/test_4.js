/*---
description: njs unit::test_4
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(false && true || true, "true");
});

testCase(1, function () {
checkEval(false && (true || true), "false");
});

testCase(2, function () {
checkEval(true && (null ?? true), "true");
});

testCase(3, function () {
checkEval((null || undefined) ?? (true && true), "true");
});

testCase(4, function () {
checkEval(undefined ?? null ?? false ?? true, "false");
});

testCase(5, function () {
checkThrows("SyntaxError", "1 && 1 ?? true");
});

testCase(6, function () {
checkThrows("SyntaxError", "null ?? 0 || 1");
});

testCase(7, function () {
checkEval(null === null, "true");
});

testCase(8, function () {
checkEval(null !== null, "false");
});

testCase(9, function () {
checkEval(null == null, "true");
});

testCase(10, function () {
checkEval(null != null, "false");
});

testCase(11, function () {
checkEval(null < null, "false");
});

testCase(12, function () {
checkEval(null > null, "false");
});

testCase(13, function () {
checkEval(null <= null, "true");
});

testCase(14, function () {
checkEval(null >= null, "true");
});

;__ce.end(undefined);
