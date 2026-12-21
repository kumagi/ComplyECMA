/*---
description: go-quickjs TestClassInheritance
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class A { m() { return 1; } } class B extends A {} checkEval(new B().m(), "1");
});

testCase(1, function () {
class A { constructor(x) { this.x = x; } }
		  class B extends A { constructor(x) { super(x * 2); } }
		  checkEval(new B(3).x, "6");
});

testCase(2, function () {
class A { constructor(x) { this.x = x; } } class B extends A {} checkEval(new B(4).x, "4");
});

testCase(3, function () {
class A {} class B extends A {} checkEval(new B() instanceof A, "true");
});

testCase(4, function () {
class A {} class B extends A {} checkEval(new B() instanceof B, "true");
});

testCase(5, function () {
class A { static s() { return 1; } } class B extends A {} checkEval(B.s(), "1");
});

testCase(6, function () {
class A {} class B extends A {} checkEval(Object.getPrototypeOf(B) === A, "true");
});

testCase(7, function () {
class A {} class B extends A {} checkEval(Object.getPrototypeOf(B.prototype) === A.prototype, "true");
});

;__ce.end(undefined);
