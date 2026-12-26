/*---
description: njs unit::Hex_Numbers
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(0x0, "0");
});

testCase(1, function () {
checkEval(-0x1, "-1");
});

testCase(2, function () {
checkEval(0xffFF, "65535");
});

testCase(3, function () {
checkEval(0X00_00_BE_EF, "48879");
});

testCase(4, function () {
checkEval(0x21bc2b266d3a3600000000000000000000000000000000000000000000000000000, "6.25e+79");
});

testCase(5, function () {
checkEval(0x21bc2b266d3a36000000000000000000000000000000000000000000000000000000, "1e+81");
});

testCase(6, function () {
checkThrows("SyntaxError", "0x");
});

testCase(7, function () {
checkThrows("SyntaxError", "0xffff.");
});

testCase(8, function () {
checkThrows("SyntaxError", "0x12g");
});

testCase(9, function () {
checkThrows("SyntaxError", "0X_ff");
});

testCase(10, function () {
checkThrows("SyntaxError", "0X + 1");
});

testCase(11, function () {
checkThrows("SyntaxError", "0xff_");
});

testCase(12, function () {
checkThrows("SyntaxError", "0Xf__f");
});

testCase(13, function () {
checkEval(evalText(";"), "undefined");
});

testCase(14, function () {

 checkEval(+1, "1");
});

;__ce.end(undefined);
