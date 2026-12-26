/*---
description: SandboxJS arithmetic_operators_3
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function () {
let x = 5; return ++x
})(), "6");
});

testCase(1, function () {
checkEval((function () {
let x = 5; x--; return x
})(), "4");
});

testCase(2, function () {
checkEval((function () {
let x = 5; return --x
})(), "4");
});

;__ce.end(undefined);
