/*---
description: SandboxJS logical_operators_4
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(!true, "false");
});

testCase(1, function () {
checkEval(!false, "true");
});

;__ce.end(undefined);
