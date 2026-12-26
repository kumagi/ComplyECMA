/*---
description: SandboxJS functions
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
checkEval((() => '1' + (() => '22')())(), "122");
});

testCase(2, function () {
checkEval((a => a + 1)(1), "2");
});

testCase(3, function () {
checkEval((function () {
function f(a) { return a + 1 } return f(2);
})(), "3");
});

testCase(5, function () {
checkEval((function () {
let y = {a: 1, b(x) {return this.a + x}}; return y.b(2)
})(), "3");
});

testCase(6, function () {
checkEval((function () {
let y = {a: '2', b() {return this.a = '1'}}; y.b(); return y.a
})(), "1");
});

testCase(7, function () {
checkEval(Math.pow(...[2, 2]), "4");
});

testCase(8, function () {
checkEval((function () {
return f(); function f() { return 1; }
})(), "1");
});

testCase(9, function () {
checkEval((function () {
return add(2, 3); function add(a, b) { return a + b; }
})(), "5");
});

testCase(10, function () {
checkEval((function () {
let x = f(); function f() { return 42; } return x;
})(), "42");
});

testCase(11, function () {
checkEval((function () {
function fn(a, b,) { return a + b } return fn(1, 2);
})(), "3");
});

testCase(12, function () {
checkEval((function () {
function fn(a, b) { return a + b } return fn(1, 2,);
})(), "3");
});

testCase(13, function () {
checkEval(((a, b,) => a + b)(1, 2), "3");
});

;__ce.end(undefined);
