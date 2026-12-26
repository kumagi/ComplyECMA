/*---
description: SandboxJS defaults_3
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function () {
const fn = ({x = 1, y = 2} = {}) => x + y; return fn()
})(), "3");
});

testCase(1, function () {
checkEval((function () {
const fn = ({x = 1, y = 2} = {}) => x + y; return fn({x: 5})
})(), "7");
});

;__ce.end(undefined);
