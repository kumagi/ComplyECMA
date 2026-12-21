/*---
description: go-quickjs TestSuperHomeObject
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var p = {greet() { return "p"; }};
		  var o = {__proto__: p, greet() { return "o+" + super.greet(); }};
		  checkEval(o.greet(), "o+p");
});

testCase(1, function () {
var o = {m() { return typeof super.toString; }}; checkEval(o.m(), "function");
});

testCase(2, function () {
var p = {greet() { return "p"; }};
		  var o = {__proto__: p, greet() { return super.greet(); }};
		  var f = o.greet; checkEval(f.call({}), "p");
});

testCase(3, function () {
class A { m() { return 1; } }
		  class B extends A { constructor() { super(); this.v = super.m(); } }
		  checkEval(String(new B().v), "1");
});

testCase(4, function () {
class A { static m() { return 1; } }
		  class B extends A { static n() { return super.m(); } }
		  checkEval(String(B.n()), "1");
});

testCase(5, function () {
class A { get x() { return 1; } }
		  class B extends A { get x() { return super.x + 1; } }
		  checkEval(String(new B().x), "2");
});

testCase(6, function () {
class A { m() { return 1; } }
		  class B extends A { ["m"]() { return super.m() + 1; } }
		  checkEval(String(new B().m()), "2");
});

;__ce.end(undefined);
