/*---
description: njs unit::Numbers_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(18446744073709551616, "18446744073709552000");
});

testCase(1, function () {
checkEval(1.79769313_48623157E+3_0_8, "1.7976931348623157e+308");
});

testCase(2, function () {
checkEval(+1, "1");
});

testCase(3, function () {
checkEval(+1, "1");

});

testCase(4, function () {
checkThrows("SyntaxError", ".");
});

testCase(5, function () {
checkThrows("SyntaxError", "0_1");
});

testCase(6, function () {
checkThrows("SyntaxError", "1_");
});

testCase(7, function () {
checkThrows("SyntaxError", "1__0");
});

testCase(8, function () {
checkThrows("SyntaxError", "._1");
});

testCase(9, function () {
checkThrows("SyntaxError", ".1_");
});

testCase(10, function () {
checkThrows("SyntaxError", "1_.1");
});

testCase(11, function () {
checkThrows("SyntaxError", ".0__1");
});

testCase(12, function () {
checkThrows("SyntaxError", "1e_1");
});

testCase(13, function () {
checkThrows("SyntaxError", "1e-_1");
});

testCase(14, function () {
checkThrows("SyntaxError", "1E1__0");
});

;__ce.end(undefined);
