/*---
description: SandboxJS logical_operators
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(2, function () {
checkEval(!({}).a?.a, "true");
});

testCase(3, function () {
checkEval(!({a: {a: 1}}).a?.a, "false");
});

testCase(4, function () {
checkEval(!({a: {a: 0}}).a?.a, "true");
});

testCase(5, function () {
checkEval(!({}).a ? true : false, "true");
});

testCase(8, function () {
checkEval(null ?? 'default', "default");
});

testCase(9, function () {
checkEval(undefined ?? 'default', "default");
});

testCase(10, function () {
checkEval(0 ?? 'default', "0");
});

testCase(11, function () {
checkEval('' ?? 'default', "");
});

testCase(12, function () {
checkEval(false ?? 'default', "false");
});

testCase(13, function () {
checkEval(NaN ?? 'default', "NaN");
});

testCase(14, function () {
checkEval(null ?? null ?? 'default', "default");
});

;__ce.end(undefined);
