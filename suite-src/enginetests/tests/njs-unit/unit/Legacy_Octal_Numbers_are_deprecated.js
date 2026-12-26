/*---
description: njs unit::Legacy_Octal_Numbers_are_deprecated
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(4, function () {
checkThrows("SyntaxError", "0_");
});

testCase(5, function () {
checkThrows("SyntaxError", "00_1");
});

testCase(6, function () {
checkEval(0b0, "0");
});

testCase(7, function () {
checkEval(0B10, "2");
});

testCase(8, function () {
checkEval(0b0_1_0_1, "5");
});

testCase(9, function () {
checkEval(-0B1111_1111, "-255");
});

testCase(10, function () {
checkEval(0b111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000, "1.2379400392853803e+27");
});

testCase(11, function () {
checkThrows("SyntaxError", "0b");
});

testCase(12, function () {
checkThrows("SyntaxError", "0B12");
});

testCase(13, function () {
checkThrows("SyntaxError", "0b_11");
});

testCase(14, function () {
checkThrows("SyntaxError", "0b + 1");
});

;__ce.end(undefined);
