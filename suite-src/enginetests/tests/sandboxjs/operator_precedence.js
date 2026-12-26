/*---
description: SandboxJS operator_precedence
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
checkEval(true && true || false, "true");
});

testCase(2, function () {
checkEval(true || true && false, "true");
});

testCase(3, function () {
checkEval(1 && 2 == 1, "false");
});

testCase(4, function () {
checkEval(1 + 2 === 1 + 2 === 1 && 2, "false");
});

testCase(5, function () {
checkEval(true === 1 && 2, "false");
});

testCase(6, function () {
checkEval(-1 < 1 && 2 > 1, "true");
});

testCase(7, function () {
checkEval(!5 > 3, "false");
});

testCase(8, function () {
checkEval(!5 < 3, "true");
});

testCase(9, function () {
checkEval(!0 === true, "true");
});

testCase(10, function () {
checkEval(!false && true, "true");
});

testCase(11, function () {
checkEval(!true || true, "true");
});

testCase(12, function () {
checkEval(!false && false || true, "true");
});

testCase(13, function () {
checkEval(5 > 3 > 1, "false");
});

testCase(14, function () {
checkEval(1 < 2 < 3, "true");
});

;__ce.end(undefined);
