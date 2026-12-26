/*---
description: njs unit::very_long_test_under_MSAN_18
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('abc'.match(/a*/g), "a,,,");
});

testCase(1, function () {
checkEval('abc'.match(/z*/g), ",,,");
});

testCase(2, function () {
checkEval('abc'.match(/.?/g), "a,b,c,");
});

testCase(3, function () {
checkEval(''.match(/a*/g), "");
});

testCase(4, function () {
checkEval(''.match(/.?/g), "");
});

testCase(5, function () {
checkEval('абв'.match(/я?/g), ",,,");
});

testCase(6, function () {
checkEval('αβγ'.match(/z*/g), ",,,");
});

testCase(7, function () {
checkEval('囲碁織'.match(/z*/g), ",,,");
});

testCase(9, function () {
checkEval('abcdefgh'.match(), "");
});

testCase(10, function () {
checkEval('abcdefgh'.match(''), "");
});

testCase(11, function () {
checkEval('abcdefgh'.match(undefined), "");
});

testCase(12, function () {
checkEval('abcdefgh'.match(/def/), "def");
});

testCase(13, function () {
checkEval('abcdefgh'.match('def'), "def");
});

testCase(14, function () {
checkEval('123456'.match('45'), "45");
});

;__ce.end(undefined);
