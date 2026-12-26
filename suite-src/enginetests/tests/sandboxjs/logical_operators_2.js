/*---
description: SandboxJS logical_operators_2
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(1 ?? 2 ?? 3, "1");
});

testCase(1, function () {
checkEval(null ?? 2 ?? 3, "2");
});

testCase(2, function () {
checkEval(({a: 1}).a ?? 'default', "1");
});

testCase(3, function () {
checkEval(({}).a ?? 'default', "default");
});

testCase(4, function () {
checkEval(({}).a?.b ?? 'default', "default");
});

testCase(5, function () {
checkEval(null?.a ?? 'default', "default");
});

testCase(6, function () {
checkEval(({a: {b: 1}}).a?.b ?? 'default', "1");
});

testCase(7, function () {
checkEval(({a: null}).a?.b ?? 'default', "default");
});

testCase(10, function () {
checkEval((null ?? false) || 'fallback', "fallback");
});

testCase(11, function () {
checkEval((function () {
let x = 0; (1 ?? (x = 1)); return x
})(), "0");
});

testCase(12, function () {
checkEval((function () {
let x = 0; (null ?? (x = 1)); return x
})(), "1");
});

testCase(13, function () {
checkEval((function () {
let x = 0; (undefined ?? (x = 1)); return x
})(), "1");
});

testCase(14, function () {
checkEval((function () {
let x = 0; (0 ?? (x = 1)); return x
})(), "0");
});

;__ce.end(undefined);
