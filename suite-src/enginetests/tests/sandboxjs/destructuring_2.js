/*---
description: SandboxJS destructuring_2
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function () {
const {a = 5} = {a: 10}; return a
})(), "10");
});

testCase(1, function () {
checkEval((function () {
const {a = 1, b = 2} = {a: 10}; return a + b
})(), "12");
});

testCase(2, function () {
checkEval((function () {
const {a: x = 99} = {}; return x
})(), "99");
});

testCase(3, function () {
checkEval((function () {
const {a: x = 99} = {a: 1}; return x
})(), "1");
});

testCase(4, function () {
checkEval((function () {
const {a, ...rest} = {a: 1, b: 2, c: 3}; return rest.b + rest.c
})(), "5");
});

testCase(5, function () {
checkEval((function () {
const {a, b, ...rest} = {a: 1, b: 2, c: 3, d: 4}; return Object.keys(rest).length
})(), "2");
});

testCase(6, function () {
checkEval((function () {
const {...all} = {a: 1, b: 2}; return all.a + all.b
})(), "3");
});

testCase(7, function () {
checkEval((function () {
const [a, [b, c]] = [1, [2, 3]]; return a + b + c
})(), "6");
});

testCase(8, function () {
checkEval((function () {
const [[a]] = [[1]]; return a
})(), "1");
});

testCase(9, function () {
checkEval((function () {
const {a: {b}} = {a: {b: 42}}; return b
})(), "42");
});

testCase(10, function () {
checkEval((function () {
const {a: {b, c}} = {a: {b: 1, c: 2}}; return b + c
})(), "3");
});

testCase(11, function () {
checkEval((function () {
const {a: [x, y]} = {a: [1, 2]}; return x + y
})(), "3");
});

testCase(12, function () {
checkEval((function () {
const [a, {b, c}] = [1, {b: 2, c: 3}]; return a + b + c
})(), "6");
});

testCase(13, function () {
checkEval((function () {
const {a: {b = 10} = {}} = {}; return b
})(), "10");
});

testCase(14, function () {
checkEval((function () {
const [a = 1, [b = 2] = []] = []; return a + b
})(), "3");
});

;__ce.end(undefined);
