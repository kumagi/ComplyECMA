/*---
description: go-quickjs TestSuperInStaticInitializers
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class A { static m() { return 1 } } class B extends A { static x = super.m(); }
		  checkEval(String(B.x), "1");
});

testCase(1, function () {
class A { static m() { return 2 } }
		  class B extends A { static { B.y = super.m() } } checkEval(String(B.y), "2");
});

testCase(2, function () {
class A { static m() { return 3 } }
		  class B extends A { static n() { return super.m() } } checkEval(String(B.n()), "3");
});

testCase(3, function () {
class A { static get p() { return 5 } }
		  class B extends A { static x = super.p; } checkEval(String(B.x), "5");
});

testCase(4, function () {
class A { static m() { return 6 } }
		  class B extends A { static x = (() => super.m())(); } checkEval(String(B.x), "6");
});

testCase(5, function () {
class A { m() { return 1 } }
		  class B extends A { static x = typeof super.m; } checkEval(B.x, "undefined");
});

testCase(6, function () {
class A { m() { return 4 } } class B extends A { x = super.m(); }
		  checkEval(String(new B().x), "4");
});

testCase(7, function () {
class A { m() { return 7 } } class B extends A { x = () => super.m(); }
		  checkEval(String(new B().x()), "7");
});

;__ce.end(undefined);
