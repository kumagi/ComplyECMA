/*---
description: SandboxJS bitwise_operators_2
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(5 & 7 & 3, "1");
});

testCase(1, function () {
checkEval(1 | 2 | 4, "7");
});

testCase(2, function () {
checkEval(15 ^ 10 ^ 5, "0");
});

testCase(3, function () {
checkEval(~5, "-6");
});

;__ce.end(undefined);
