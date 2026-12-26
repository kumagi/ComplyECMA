/*---
description: SandboxJS logical_operators_3
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function () {
let x = 0; ('' ?? (x = 1)); return x
})(), "0");
});

testCase(1, function () {
checkEval((function () {
let x = 0; (false ?? (x = 1)); return x
})(), "0");
});

testCase(2, function () {
checkEval(({a: null ?? 'default'}).a, "default");
});

testCase(3, function () {
checkEval([null ?? 1, 2 ?? 3][0], "1");
});

testCase(4, function () {
checkEval([null ?? 1, undefined ?? 3][1], "3");
});

testCase(5, function () {
checkEval((function () {
let outputs = {classify: {intent: 'greeting'}}; return (outputs['classify']?.intent ?? null)
})(), "greeting");
});

testCase(6, function () {
checkEval(null ?? 5 ? "yes" : "no", "yes");
});

testCase(7, function () {
checkEval(null ?? 0 ? "yes" : "no", "no");
});

testCase(8, function () {
checkEval(!~0, "false");
});

testCase(9, function () {
checkEval(true && true && true, "true");
});

testCase(10, function () {
checkEval(false || false || true, "true");
});

testCase(11, function () {
checkEval(null ?? null ?? null ?? 'default', "default");
});

testCase(12, function () {
checkEval(1 || 2 && 3, "1");
});

testCase(13, function () {
checkEval(0 && 1 || 2, "2");
});

testCase(14, function () {
checkEval(true || false && false, "true");
});

;__ce.end(undefined);
