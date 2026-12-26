/*---
description: njs unit::test_32
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(('abc' + 'defgh').substr(1, 4), "bcde");
});

testCase(1, function () {
checkEval('abcdefghijklmno'.substring(3, 5), "de");
});

testCase(2, function () {
checkEval('abcdefgh'.substring(3), "defgh");
});

testCase(3, function () {
checkEval('abcdefgh'.substring(5, 3), "de");
});

testCase(4, function () {
checkEval('abcdefgh'.substring(100, 120), "");
});

testCase(5, function () {
checkEval('α'.repeat(32).substring(32), "");
});

testCase(6, function () {
checkEval('α'.repeat(32).substring(32,32), "");
});

testCase(7, function () {
checkEval('abcdefghijklmno'.slice(NaN, 5), "abcde");
});

testCase(8, function () {
checkEval('abcdefghijklmno'.slice(NaN, Infinity), "abcdefghijklmno");
});

testCase(9, function () {
checkEval('abcdefghijklmno'.slice(-Infinity, Infinity), "abcdefghijklmno");
});

testCase(10, function () {
checkEval('abcdefghijklmno'.slice('0', '5'), "abcde");
});

testCase(11, function () {
checkEval('abcdefghijklmno'.slice(3, 5), "de");
});

testCase(12, function () {
checkEval('abcdefgh'.slice(3), "defgh");
});

testCase(13, function () {
checkEval('abcdefgh'.slice(undefined, undefined), "abcdefgh");
});

testCase(14, function () {
checkEval('abcdefgh'.slice(undefined), "abcdefgh");
});

;__ce.end(undefined);
