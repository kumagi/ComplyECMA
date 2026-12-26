/*---
description: SandboxJS data_types_3
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(true, "true");
});

testCase(1, function () {
checkEval(false, "false");
});

testCase(2, function () {
checkEval(undefined === undefined, "true");
});

;__ce.end(undefined);
