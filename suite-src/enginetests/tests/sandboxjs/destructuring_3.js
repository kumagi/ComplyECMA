/*---
description: SandboxJS destructuring_3
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function () {
var [p, q] = [1, 2]; return p + q
})(), "3");
});

testCase(1, function () {
checkEval((function () {
let {x, y} = {x: 10, y: 20}; return x + y
})(), "30");
});

testCase(2, function () {
checkEval((function () {
const key = "a"; const {[key]: val} = {a: 42}; return val
})(), "42");
});

testCase(3, function () {
checkEval((function () {
const {["a" + "b"]: v} = {ab: 42}; return v
})(), "42");
});

testCase(4, function () {
checkEval((function () {
const k = "a"; const {[k]: v = 10} = {}; return v
})(), "10");
});

testCase(5, function () {
checkEval((function () {
const a = "x", b = "y"; const {[a]: v1, [b]: v2} = {x: 1, y: 2}; return v1 + v2
})(), "3");
});

testCase(6, function () {
checkEval((function () {
function f({["a"]: v}) { return v }; return f({a: 42})
})(), "42");
});

testCase(7, function () {
checkEval((function () {
function fn([a, b]) { return a + b }; return fn([1, 2])
})(), "3");
});

testCase(8, function () {
checkEval((function () {
const fn = ([a, b]) => a + b; return fn([10, 20])
})(), "30");
});

testCase(9, function () {
checkEval((function () {
function fn({a, b}) { return a + b }; return fn({a: 1, b: 2})
})(), "3");
});

testCase(10, function () {
checkEval((function () {
const fn = ({a, b}) => a + b; return fn({a: 5, b: 6})
})(), "11");
});

testCase(11, function () {
checkEval((function () {
function fn({a: x, b: y}) { return x + y }; return fn({a: 3, b: 4})
})(), "7");
});

testCase(12, function () {
checkEval((function () {
function fn({a = 10, b = 20} = {}) { return a + b }; return fn({})
})(), "30");
});

testCase(13, function () {
checkEval((function () {
function fn({a = 10, b = 20} = {}) { return a + b }; return fn({a: 1})
})(), "21");
});

testCase(14, function () {
checkEval((function () {
function fn({a}, [b, c]) { return a + b + c }; return fn({a: 1}, [2, 3])
})(), "6");
});

;__ce.end(undefined);
