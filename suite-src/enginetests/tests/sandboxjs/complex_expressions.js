/*---
description: SandboxJS complex_expressions
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function () {
let a = null; let b = [a?.a]; return b[0] === undefined && b.length
})(), "1");
});

testCase(1, function () {
checkEval((test2 = 1,(() => 2)(),test2), "1");
});

testCase(2, function () {
checkEval((function () {
const a = () => {return 1}; const b = () => {return 2}; return (() => a() + b())()
})(), "3");
});

testCase(3, function () {
checkEval(({}).a?.toSring() + ({}).b?.toString(), "NaN");
});

testCase(4, function () {
checkEval(({})['b']?.toString() === undefined, "true");
});

testCase(5, function () {
checkEval(({}).c?.()() ? 1 : 2, "2");
});

testCase(6, function () {
checkEval((function () {
function plus(n,u){return n+u};function minus(n,u){return n-u};var added=plus(1,10);return minus(added,5);
})(), "6");
});

testCase(7, function () {
checkEval((function () {
const f = function factorial(n) { return n <= 1 ? 1 : n * factorial(n - 1); }; return f(5)
})(), "120");
});

testCase(8, function () {
checkEval(({a: 10}).a?.toString() + 5, "105");
});

testCase(9, function () {
checkEval((function () {
let arr = [1, 2, 3]; return arr?.[1]
})(), "2");
});

testCase(10, function () {
checkEval((function () {
let obj = {fn: () => 42}; return obj?.fn?.()
})(), "42");
});

;__ce.end(undefined);
