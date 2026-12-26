/*---
description: njs unit::Spaces_U_0009U_000BU_000CU_0020U_00A0U_000AU_000DU_2028U_202
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
	

  checkEval('a' + 'b', "ab");
});

testCase(1, function () {
checkEval(evalText("'\\a \\' \\\" \\\\ \\0 \\b \\f \\n \\r \\t \\v'"), "a ' \" \\ \u0000 \b \f \n \r \t \u000b");
});

testCase(2, function () {
checkEval(evalText("'\\\n'"), "");
});

testCase(3, function () {
checkEval(evalText("'\\\r'"), "");
});

testCase(4, function () {
checkEval(evalText("'\\\r\n'"), "");
});

testCase(5, function () {
checkEval(evalText("'a\\\nb'"), "ab");
});

testCase(6, function () {
checkEval(evalText("'a\\\rb'"), "ab");
});

testCase(7, function () {
checkEval(evalText("'a\\\r\nb'"), "ab");
});

testCase(8, function () {
checkThrows("SyntaxError", "'a\\\n\rb'");
});

testCase(9, function () {
checkThrows("SyntaxError", "'a\\\nb\nc'");
});

testCase(10, function () {
checkThrows("SyntaxError", "'abcde");
});

testCase(11, function () {
checkThrows("SyntaxError", "'\\");
});

testCase(12, function () {
checkThrows("SyntaxError", "'\\\r\n");
});

testCase(13, function () {
checkThrows("SyntaxError", "'\\'");
});

testCase(14, function () {
checkThrows("SyntaxError", "'a\n");
});

;__ce.end(undefined);
