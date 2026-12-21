/*---
description: go-quickjs TestSuper
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class A { m() { return "a"; } }
		  class B extends A { m() { return super.m() + "b"; } }
		  checkEval(new B().m(), "ab");
});

testCase(1, function () {
class A { get v() { return 1; } }
		  class B extends A { get v() { return super.v + 1; } }
		  checkEval(new B().v, "2");
});

testCase(2, function () {
class A { m() { return this.n; } }
		  class B extends A { constructor() { super(); this.n = 7; } m() { return super.m(); } }
		  checkEval(new B().m(), "7");
});

testCase(3, function () {
class A { constructor() { this.v = 1; } }
		  class B extends A { constructor() { super(); this.w = 2; } }
		  const b = new B(); checkEval(b.v + b.w, "3");
});

;__ce.end(undefined);
