/*---
description: SandboxJS defaults_2
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function () {
function fn(name = "world") { return "hello " + name }; return fn("there")
})(), "hello there");
});

testCase(1, function () {
checkEval((function () {
function make() { return 42 }; function fn(a = make()) { return a }; return fn()
})(), "42");
});

testCase(2, function () {
checkEval((function () {
let calls = 0; function make() { calls++; return 1 }; function fn(a = make()) { return a }; fn(99); return calls
})(), "0");
});

testCase(3, function () {
checkEval((function () {
let n = 0; function next() { return ++n }; function fn(a = next()) { return a }; fn(); fn(); return fn()
})(), "3");
});

testCase(4, function () {
checkEval((function () {
function fn(a = 2, b = a * 3, c = a + b) { return c }; return fn()
})(), "8");
});

testCase(5, function () {
checkEval((function () {
function fn({a = 1, b = 2} = {}) { return a + b }; return fn()
})(), "3");
});

testCase(6, function () {
checkEval((function () {
function fn({a = 1, b = 2} = {}) { return a + b }; return fn({a: 10})
})(), "12");
});

testCase(7, function () {
checkEval((function () {
function fn([a = 10, b = 20] = []) { return a + b }; return fn()
})(), "30");
});

testCase(8, function () {
checkEval((function () {
function fn([a = 10, b = 20] = []) { return a + b }; return fn([1])
})(), "21");
});

testCase(9, function () {
checkEval((function () {
const obj = { fn(a = 7) { return a } }; return obj.fn()
})(), "7");
});

testCase(10, function () {
checkEval((function () {
function sum(n, acc = 0) { if (n <= 0) return acc; return sum(n - 1, acc + n) }; return sum(5)
})(), "15");
});

testCase(11, function () {
checkEval((function () {
function fn(a = 5, b = 6) { return a + b }; return fn(undefined, 10)
})(), "15");
});

testCase(12, function () {
checkEval((function () {
function fn(a = [1, 2, 3]) { return a.length }; return fn()
})(), "3");
});

testCase(13, function () {
checkEval((function () {
function fn(opts = { x: 10, y: 20 }) { return opts.x + opts.y }; return fn()
})(), "30");
});

;__ce.end(undefined);
