/*---
description: njs unit::Spaces_U_0009U_000BU_000CU_0020U_00A0U_000AU_000DU_2028U_202_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('\u{000FFFF}'.charCodeAt(0), "65535");
});

testCase(1, function () {
checkEval(evalText("'\\u{0000000000000000041}'"), "A");
});

testCase(2, function () {
checkEval('\u{0000000}'.charCodeAt(0), "0");
});

testCase(3, function () {
checkThrows("SyntaxError", "'\\u{000110000}'");
});

testCase(4, function () {
checkThrows("SyntaxError", "'\\u{000011111111111111110}'");
});

testCase(5, function () {
checkThrows("SyntaxError", "'\\u{000000g}'");
});

testCase(6, function () {
checkThrows("SyntaxError", "'\\u{000000'");
});

testCase(7, function () {
checkEval(evalText("'\\x61'"), "a");
});

testCase(8, function () {
checkEval(''.length, "0");
});

testCase(9, function () {
checkEval('abc'.length, "3");
});

testCase(10, function () {
checkEval('привет\n'.length, "7");
});

testCase(11, function () {
checkEval('привет\n\u{61}\u{3B1}\u{20AC}'.length, "10");
});

testCase(12, function () {
checkEval(evalText("'\\ud83d\\udc4d'"), "\ud83d\udc4d");
});

testCase(14, function () {
checkEval('\u00A0aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa'.length, "35");
});

;__ce.end(undefined);
