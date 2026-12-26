/*---
description: njs unit::test_33
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('abcdefgh'.slice(undefined, 1), "a");
});

testCase(1, function () {
checkEval('abcdefgh'.slice(3, undefined), "defgh");
});

testCase(2, function () {
checkEval('abcde'.slice(50), "");
});

testCase(3, function () {
checkEval('abcde'.slice(1, 50), "bcde");
});

testCase(4, function () {
checkEval('abcdefgh'.slice(3, -2), "def");
});

testCase(5, function () {
checkEval('abcdefgh'.slice(5, 3), "");
});

testCase(6, function () {
checkEval('abcdefgh'.slice(100, 120), "");
});

testCase(7, function () {
checkEval(String.prototype.substring(1, 5), "");
});

testCase(9, function () {
checkEval(String.prototype.slice(1, 5), "");
});

testCase(10, function () {
checkEval('abc'.charAt(1 + 1), "c");
});

testCase(11, function () {
checkEval('abc'.charAt(3), "");
});

testCase(12, function () {
checkEval('abc'.charAt(undefined), "a");
});

testCase(13, function () {
checkEval('abc'.charAt(null), "a");
});

testCase(14, function () {
checkEval('abc'.charAt(false), "a");
});

;__ce.end(undefined);
