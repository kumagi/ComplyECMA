/*---
description: njs unit::Spaces_U_0009U_000BU_000CU_0020U_00A0U_000AU_000DU_2028U_202_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "'a\r");
});

testCase(1, function () {
checkThrows("SyntaxError", "\"a\n");
});

testCase(2, function () {
checkEval(evalText("'\\u03B1'"), "α");
});

testCase(3, function () {
checkThrows("SyntaxError", "'\\u'");
});

testCase(4, function () {
checkThrows("SyntaxError", "'\\uzzzz'");
});

testCase(5, function () {
checkThrows("SyntaxError", "'\\u03B'");
});

testCase(6, function () {
checkThrows("SyntaxError", "'\\u03BG'");
});

testCase(7, function () {
checkThrows("SyntaxError", "'\\u03B '");
});

testCase(8, function () {
checkEval(evalText("'\\u{61}\\u{3B1}\\u{20AC}'"), "aα€");
});

testCase(9, function () {
checkThrows("SyntaxError", "'\\u{'");
});

testCase(10, function () {
checkThrows("SyntaxError", "'\\u{}'");
});

testCase(11, function () {
checkThrows("SyntaxError", "'\\u{1234567}'");
});

testCase(12, function () {
checkThrows("SyntaxError", "'\\u{a00000}'");
});

testCase(13, function () {
checkThrows("SyntaxError", "'\\u{11111111111111110}'");
});

testCase(14, function () {
checkThrows("SyntaxError", "`\\u{11111111111111110`");
});

;__ce.end(undefined);
