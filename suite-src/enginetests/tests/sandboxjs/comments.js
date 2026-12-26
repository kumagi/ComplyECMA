/*---
description: SandboxJS comments
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
/* 2 */ ;checkEval(1, "1");
});

testCase(1, function () {
checkEval(1, "1"); // 2
});

testCase(2, function () {
/* 2 */ ;checkEval((() => /* 3 */ 1)(), "1"); // 4
});

;__ce.end(undefined);
