/*---
description: SandboxJS defaults
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function () {
function fn(a = 1) { return a }; return fn()
})(), "1");
});

testCase(1, function () {
checkEval((function () {
function fn(a = 1) { return a }; return fn(5)
})(), "5");
});

testCase(2, function () {
checkEval((function () {
function fn(a = 1, b = 2) { return a + b }; return fn()
})(), "3");
});

testCase(3, function () {
checkEval((function () {
function fn(a = 1, b = 2) { return a + b }; return fn(10)
})(), "12");
});

testCase(4, function () {
checkEval((function () {
function fn(a = 1, b = 2) { return a + b }; return fn(10, 20)
})(), "30");
});

testCase(5, function () {
checkEval((function () {
function fn(a, b = 2) { return a + b }; return fn(10)
})(), "12");
});

testCase(6, function () {
checkEval((function () {
function fn(a, b = 2) { return a + b }; return fn(10, 20)
})(), "30");
});

testCase(7, function () {
checkEval((function () {
function fn(a = 1 + 2) { return a }; return fn()
})(), "3");
});

testCase(8, function () {
checkEval((function () {
function fn(a = 1, b = a + 1) { return b }; return fn()
})(), "2");
});

testCase(9, function () {
checkEval((function () {
const fn = (a = 10) => a; return fn()
})(), "10");
});

testCase(10, function () {
checkEval((function () {
const fn = (a = 10) => a; return fn(5)
})(), "5");
});

testCase(11, function () {
checkEval((function () {
const fn = (a = 1, b = 2) => a + b; return fn()
})(), "3");
});

testCase(12, function () {
checkEval((function () {
function fn(a = 1, ...rest) { return a + rest.length }; return fn()
})(), "1");
});

testCase(13, function () {
checkEval((function () {
function fn(a = 1, ...rest) { return a + rest.length }; return fn(10, 20, 30)
})(), "12");
});

testCase(14, function () {
checkEval((function () {
function fn(name = "world") { return "hello " + name }; return fn()
})(), "hello world");
});

;__ce.end(undefined);
