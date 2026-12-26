/*---
description: njs unit::Spaces_U_0009U_000BU_000CU_0020U_00A0U_000AU_000DU_2028U_202_4
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(8, function () {
checkThrows("SyntaxError", "'\\u{D800}\\u{'");
});

testCase(9, function () {
checkEval('α' !== '\α', "false");
});

testCase(10, function () {
checkEval('r' !== '\r', "true");
});

testCase(11, function () {
checkEval('aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaα'[32], "α");
});

testCase(12, function () {
checkEval('aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaα'[33], "α");
});

testCase(13, function () {
checkEval('aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaα'[34], "α");
});

testCase(14, function () {
checkEval('aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaα'[35], "α");
});

;__ce.end(undefined);
