/*---
description: njs unit::very_long_test_under_MSAN_23
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("RangeError", function () {
''.repeat(-1)
});
});

testCase(1, function () {
checkThrows("RangeError", function () {
'a'.repeat(2147483647)
});
});

testCase(2, function () {
checkThrows("RangeError", function () {
'a'.repeat(2147483648)
});
});

testCase(3, function () {
checkThrows("RangeError", function () {
'a'.repeat(Infinity)
});
});

testCase(4, function () {
checkEval('a'.repeat(NaN), "");
});

testCase(5, function () {
checkEval(''.repeat(2147483646), "");
});

testCase(6, function () {
checkEval(''.repeat(2147483647), "");
});

testCase(7, function () {
checkEval(''.repeat(2147483648), "");
});

testCase(8, function () {
checkThrows("RangeError", function () {
'aaaaaaaa'.repeat(2**64+1)
});
});

testCase(9, function () {
checkThrows("RangeError", function () {
''.repeat(Infinity)
});
});

testCase(10, function () {
checkEval(''.repeat(NaN), "");
});

testCase(11, function () {
checkEval(String.prototype.repeat.call({},2), "[object Object][object Object]");
});

testCase(12, function () {
checkEval('abc'.padStart(7), "    abc");
});

testCase(13, function () {
checkEval('абв'.padStart(7), "    абв");
});

testCase(14, function () {
checkEval('abc'.padStart(3), "abc");
});

;__ce.end(undefined);
