/*---
description: go-quickjs TestBigIntStringComparison
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String("1" < 2n), "true");
});

testCase(1, function () {
checkEval(String("3" > 2n), "true");
});

testCase(2, function () {
checkEval(String(2n <= "2"), "true");
});

testCase(3, function () {
checkEval(String("9007199254740993" <= 9007199254740993n), "true");
});

testCase(4, function () {
checkEval(String("9007199254740993" < 9007199254740994n), "true");
});

testCase(5, function () {
checkEval(String("  2  " < 3n), "true");
});

testCase(6, function () {
checkEval(String("" < 1n), "true");
});

testCase(7, function () {
checkEval(String("0." <= 1n), "false");
});

testCase(8, function () {
checkEval(String("0." > 1n), "false");
});

testCase(9, function () {
checkEval(String(".0" <= 1n), "false");
});

testCase(10, function () {
checkEval(String("0e0" <= 1n), "false");
});

testCase(11, function () {
checkEval(String("0n" <= 1n), "false");
});

testCase(12, function () {
checkEval(String("Infinity" <= 1n), "false");
});

testCase(13, function () {
checkEval(String("abc" < 1n), "false");
});

testCase(14, function () {
checkEval(String(1n < "abc"), "false");
});

testCase(15, function () {
checkEval(String(0n <= "1e0"), "false");
});

testCase(16, function () {
checkEval(String("0x10" > 15n), "true");
});

testCase(17, function () {
checkEval(String("-3" < 0n), "true");
});

;__ce.end(undefined);
