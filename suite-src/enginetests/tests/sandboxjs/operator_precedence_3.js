/*---
description: SandboxJS operator_precedence_3
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(2 ** 2 ** 3, "256");
});

testCase(1, function () {
checkEval(4 / 2 ** 2 * 3, "3");
});

testCase(2, function () {
checkEval(100 - 10 ** 2, "0");
});

;__ce.end(undefined);
