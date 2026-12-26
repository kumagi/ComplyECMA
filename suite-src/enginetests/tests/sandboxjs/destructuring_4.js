/*---
description: SandboxJS destructuring_4
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function () {
function fn([first, ...rest]) { return rest.length }; return fn([1, 2, 3, 4])
})(), "3");
});

testCase(1, function () {
checkEval((function () {
let count = 0; function makeArr() { count++; return [1, 2]; } const [a, b] = makeArr(); return count
})(), "1");
});

testCase(2, function () {
checkEval((function () {
let sum = 0; for (const [a, b] of [[1, 2], [3, 4]]) { sum += a + b; } return sum
})(), "10");
});

testCase(3, function () {
checkEval((function () {
let total = 0; for (const {a, b: {c}} of [{a: 1, b: {c: 2}}, {a: 3, b: {c: 4}}]) { total += a + c; } return total
})(), "10");
});

testCase(4, function () {
checkEval((function () {
const obj = {x: 1, y: 2}; const {x, y} = obj; return x + y
})(), "3");
});

;__ce.end(undefined);
