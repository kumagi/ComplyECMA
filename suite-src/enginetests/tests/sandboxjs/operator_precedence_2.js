/*---
description: SandboxJS operator_precedence_2
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(5 > 3 === true, "true");
});

testCase(1, function () {
checkEval(1 | 2 && 3, "3");
});

testCase(2, function () {
checkEval(true && 1 | 2, "3");
});

testCase(3, function () {
checkEval(4 & 5 || 0, "4");
});

testCase(4, function () {
checkEval(2 + 3 << 1, "10");
});

testCase(5, function () {
checkEval(8 >> 1 + 1, "2");
});

testCase(6, function () {
checkEval(1 << 2 * 2, "16");
});

testCase(7, function () {
checkEval(5 & 3 | 2, "3");
});

testCase(8, function () {
checkEval(8 | 4 & 2, "8");
});

testCase(9, function () {
checkEval(15 ^ 3 & 7, "12");
});

testCase(10, function () {
checkEval(2 * 3 ** 2, "18");
});

testCase(11, function () {
checkEval(10 / 2 ** 3, "1.25");
});

testCase(12, function () {
checkEval(2 + 3 ** 2, "11");
});

testCase(13, function () {
checkEval(2 * 3 * 2 ** 3, "48");
});

testCase(14, function () {
checkEval(2 ** 3 ** 2, "512");
});

;__ce.end(undefined);
