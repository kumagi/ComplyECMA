/*---
description: njs unit::Exponentiation
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(2 ** 3 ** 2, "512");
});

testCase(1, function () {
checkEval(2 ** (3 ** 2), "512");
});

testCase(2, function () {
checkEval((2 ** 3) ** 2, "64");
});

testCase(3, function () {
checkEval(3 ** 2 - 9, "0");
});

testCase(4, function () {
checkEval(-9 + 3 ** 2, "0");
});

testCase(5, function () {
checkThrows("SyntaxError", "-3 ** 2");
});

testCase(6, function () {
checkThrows("SyntaxError", "-(3) ** 2");
});

testCase(7, function () {
checkEval(-(3 ** 2), "-9");
});

testCase(8, function () {
checkEval((-3) ** 2, "9");
});

testCase(9, function () {
checkEval(1 ** NaN, "NaN");
});

testCase(10, function () {
checkEval('a' ** -0, "1");
});

testCase(11, function () {
checkEval(1.1 ** Infinity, "Infinity");
});

testCase(12, function () {
checkEval((-1.1) ** -Infinity, "0");
});

testCase(13, function () {
checkEval((-1) ** Infinity, "NaN");
});

testCase(14, function () {
checkEval(1 ** -Infinity, "NaN");
});

;__ce.end(undefined);
