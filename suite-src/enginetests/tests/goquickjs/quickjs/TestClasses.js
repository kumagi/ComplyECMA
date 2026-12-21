/*---
description: go-quickjs TestClasses
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class A { constructor(x) { this.x = x; } } checkEval(new A(5).x, "5");
});

testCase(1, function () {
class A { m() { return 3; } } checkEval(new A().m(), "3");
});

testCase(2, function () {
class A { get v() { return 7; } } checkEval(new A().v, "7");
});

testCase(3, function () {
class A { set v(n) { this.n = n; } } const a = new A(); a.v = 4; checkEval(a.n, "4");
});

testCase(4, function () {
class A { static s() { return 8; } } checkEval(A.s(), "8");
});

testCase(5, function () {
class A { m() {} } const a = new A(), b = new A(); checkEval(a.m === b.m, "true");
});

testCase(6, function () {
class A {} checkEval(new A() instanceof A, "true");
});

testCase(7, function () {
class A {} checkEval(Object.getPrototypeOf(new A()) === A.prototype, "true");
});

testCase(8, function () {
class A { constructor() { this.v = 1; } } checkEval(new A().constructor === A, "true");
});

testCase(9, function () {
const C = class { m() { return 2; } }; checkEval(new C().m(), "2");
});

;__ce.end(undefined);
