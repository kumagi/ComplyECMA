/*---
description: njs unit::very_long_test_under_MSAN_16
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "/[\\");
});

testCase(1, function () {
checkEval(/\s*;\s*/, "/\\s*;\\s*/");
});

testCase(2, function () {
checkEval(/]/, "/]/");
});

testCase(3, function () {
checkEval(RegExp(']'), "/]/");
});

testCase(4, function () {
checkEval(RegExp('[\\\\]]'), "/[\\\\]]/");
});

testCase(5, function () {
checkEval(/[\\]]/, "/[\\\\]]/");
});

testCase(6, function () {
checkEval(/\]/, "/\\]/");
});

testCase(7, function () {
checkEval(RegExp('\]'), "/]/");
});

testCase(8, function () {
checkEval(/ab]cd/, "/ab]cd/");
});

testCase(9, function () {
checkEval(/ab]/, "/ab]/");
});

testCase(10, function () {
checkEval(/]cd/, "/]cd/");
});

testCase(11, function () {
checkEval(RegExp('[][a]'), "/[][a]/");
});

testCase(12, function () {
checkEval(RegExp('\\0').source[1], "0");
});

testCase(13, function () {
checkEval(RegExp(undefined, 'g').global, "true");
});

testCase(14, function () {
checkEval(RegExp('', 'g').global, "true");
});

;__ce.end(undefined);
