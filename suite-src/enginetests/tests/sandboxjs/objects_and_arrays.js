/*---
description: SandboxJS objects_and_arrays
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
checkEval((function () {
const obj1 = {a: 1, b: 2}; const obj2 = {c: 3, ...obj1}; return obj2.a
})(), "1");
});

testCase(2, function () {
checkEval((function () {
const obj1 = {a: 1, b: 2}; const obj2 = {...obj1, b: 5}; return obj2.b
})(), "5");
});

testCase(3, function () {
checkEval((function () {
const obj1 = {x: 10}; const obj2 = {y: 20}; const obj3 = {...obj1, ...obj2}; return obj3.x + obj3.y
})(), "30");
});

testCase(4, function () {
checkEval((function () {
const arr1 = [1, 2, 3]; const arr2 = [...arr1, 4, 5]; return arr2.length
})(), "5");
});

testCase(5, function () {
checkEval((function () {
const a = 1; const obj = {a, b: a + 1}; return obj.a + obj.b
})(), "3");
});

testCase(6, function () {
checkEval((function () {
let c = 0; function k() { c++; return "a" } let o = {[k()]: 1}; return c
})(), "1");
});

testCase(7, function () {
checkEval((function () {
let m = "greet"; let o = {[m]() { return "hi" }}; return o.greet()
})(), "hi");
});

testCase(8, function () {
checkEval((function () {
let o = {["say"]() { return "hello" }}; return o.say()
})(), "hello");
});

testCase(9, function () {
checkEval((function () {
let o = {["a" + "b"]() { return 1 }}; return o.ab()
})(), "1");
});

testCase(10, function () {
checkEval((function () {
let o = {x: 10, ["getX"]() { return this.x }}; return o.getX()
})(), "10");
});

testCase(11, function () {
checkEval([1,2,3,].length, "3");
});

testCase(12, function () {
checkEval(Object.keys({a:1,b:2,}).length, "2");
});

testCase(13, function () {
checkEval([,].length, "1");
});

testCase(14, function () {
checkEval(0 in [,], "false");
});

;__ce.end(undefined);
