/*---
description: njs unit::Octal_Numbers
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(0o0, "0");
});

testCase(1, function () {
checkEval(0O10, "8");
});

testCase(2, function () {
checkEval(0o011, "9");
});

testCase(3, function () {
checkEval(-0O7_7_7, "-511");
});

testCase(4, function () {
checkEval(0o7777777777777777777777777777777777700000000000000000000000000000000, "3.2138760885179806e+60");
});

testCase(5, function () {
checkThrows("SyntaxError", "0o");
});

testCase(6, function () {
checkThrows("SyntaxError", "0O778");
});

testCase(7, function () {
checkThrows("SyntaxError", "0O_7");
});

testCase(8, function () {
checkThrows("SyntaxError", "0O + 1");
});

testCase(9, function () {
checkThrows("SyntaxError", "0o7_");
});

testCase(10, function () {
checkThrows("SyntaxError", "0o7__7");
});

testCase(11, function () {
checkThrows("SyntaxError", "0o7.1");
});

;__ce.end(undefined);
