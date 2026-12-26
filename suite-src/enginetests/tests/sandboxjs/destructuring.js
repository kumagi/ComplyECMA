/*---
description: SandboxJS destructuring
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function () {
const [a, b] = [1, 2]; return a
})(), "1");
});

testCase(1, function () {
checkEval((function () {
const [a, b] = [1, 2]; return b
})(), "2");
});

testCase(2, function () {
checkEval((function () {
const [a, b, c] = [1, 2, 3]; return a + b + c
})(), "6");
});

testCase(3, function () {
checkEval((function () {
const [, b] = [1, 2]; return b
})(), "2");
});

testCase(4, function () {
checkEval((function () {
const [a, , c] = [1, 2, 3]; return a + c
})(), "4");
});

testCase(5, function () {
checkEval((function () {
const [a = 10] = []; return a
})(), "10");
});

testCase(6, function () {
checkEval((function () {
const [a = 10] = [5]; return a
})(), "5");
});

testCase(7, function () {
checkEval((function () {
const [a = 1, b = 2] = [10]; return a + b
})(), "12");
});

testCase(8, function () {
checkEval((function () {
const [a, b, ...rest] = [1, 2, 3, 4, 5]; return rest.length
})(), "3");
});

testCase(9, function () {
checkEval((function () {
const {a} = {a: 1}; return a
})(), "1");
});

testCase(10, function () {
checkEval((function () {
const {a, b} = {a: 1, b: 2}; return a + b
})(), "3");
});

testCase(11, function () {
checkEval((function () {
const {a: myA} = {a: 1}; return myA
})(), "1");
});

testCase(12, function () {
checkEval((function () {
const {a: x, b: y} = {a: 10, b: 20}; return x + y
})(), "30");
});

testCase(13, function () {
checkEval((function () {
const {firstName: first, lastName: last} = {firstName: "John", lastName: "Doe"}; return first + " " + last
})(), "John Doe");
});

testCase(14, function () {
checkEval((function () {
const {a = 5} = {}; return a
})(), "5");
});

;__ce.end(undefined);
