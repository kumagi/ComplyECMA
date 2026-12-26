/*---
description: SandboxJS assignment_operators_3
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function () {
let x = false; x ||= "default"; return x
})(), "default");
});

testCase(1, function () {
checkEval((function () {
let x = null; x ??= 5; return x
})(), "5");
});

testCase(2, function () {
checkEval((function () {
let x = undefined; x ??= 10; return x
})(), "10");
});

testCase(3, function () {
checkEval((function () {
let x = 0; x ??= 5; return x
})(), "0");
});

testCase(4, function () {
checkEval((function () {
let x = ""; x ??= "default"; return x
})(), "");
});

;__ce.end(undefined);
