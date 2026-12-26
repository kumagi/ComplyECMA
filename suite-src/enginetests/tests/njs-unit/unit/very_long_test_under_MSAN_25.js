/*---
description: njs unit::very_long_test_under_MSAN_25
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('1234'.padEnd(4), "1234");
});

testCase(1, function () {
checkEval('1234'.padEnd(-1), "1234");
});

testCase(2, function () {
checkEval('я'.padEnd(1), "я");
});

testCase(3, function () {
checkEval('1234'.padEnd(5), "1234 ");
});

testCase(4, function () {
checkEval('я'.padEnd(6), "я     ");
});

testCase(5, function () {
checkThrows("RangeError", function () {
'я'.padEnd(2147483647)
});
});

testCase(6, function () {
checkEval('я'.padEnd(2147483646, ''), "я");
});

testCase(7, function () {
checkEval(''.padEnd(0, ''), "");
});

testCase(8, function () {
checkEval('эю'.padEnd(3, 'я'), "эюя");
});

testCase(9, function () {
checkEval(''.padEnd(1, 0), "0");
});

testCase(10, function () {
checkEval('1234'.padEnd(8, 'abcd'), "1234abcd");
});

testCase(11, function () {
checkEval('1234'.padEnd(10, 'abcd'), "1234abcdab");
});

testCase(12, function () {
checkEval('1234'.padEnd(7, 'abcd'), "1234abc");
});

testCase(13, function () {
checkEval('абв'.padEnd(5, 'ГД'), "абвГД");
});

testCase(14, function () {
checkEval('абв'.padEnd(4, 'ГДУ'), "абвГ");
});

;__ce.end(undefined);
