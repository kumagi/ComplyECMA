/*---
description: SandboxJS arithmetic_operators_2
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function () {
let y = 5; return ++y + 2
})(), "8");
});

testCase(1, function () {
checkEval(+-5, "-5");
});

testCase(2, function () {
checkEval(~-1, "0");
});

testCase(3, function () {
checkEval((1, 2) + (3, 4), "6");
});

testCase(4, function () {
checkEval((function () {
let z = 5; return --z * 2
})(), "8");
});

testCase(5, function () {
checkEval((function () {
let z = 5; return z-- * 2
})(), "10");
});

testCase(6, function () {
checkEval(1 + 2 + 3 + 4, "10");
});

testCase(7, function () {
checkEval(10 - 5 - 2, "3");
});

testCase(8, function () {
checkEval(2 * 3 * 4, "24");
});

testCase(9, function () {
checkEval(100 / 5 / 2, "10");
});

testCase(10, function () {
checkEval(17 % 5 % 2, "0");
});

testCase(11, function () {
checkEval((function () {
let a = 1, b = 2, c = 3; return a + b + c
})(), "6");
});

testCase(12, function () {
checkEval((function () {
const a = 1, b = 2; return a * b
})(), "2");
});

testCase(13, function () {
checkEval((false ? 1 : 2) + (true ? 3 : 4), "5");
});

testCase(14, function () {
checkEval((function () {
let x = 5; x++; return x
})(), "6");
});

;__ce.end(undefined);
