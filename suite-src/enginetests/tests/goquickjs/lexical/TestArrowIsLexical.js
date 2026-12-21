/*---
description: go-quickjs TestArrowIsLexical
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {m() { return (() => this)() === o; }}; checkEval(String(o.m()), "true");
});

testCase(1, function () {
var o = {m() { var f = () => this; return f() === o; }}; checkEval(String(o.m()), "true");
});

testCase(2, function () {
var o = {m() { return (() => (() => this)())() === o; }}; checkEval(String(o.m()), "true");
});

testCase(3, function () {
var o = {m() { return () => this; }}; var f = o.m();
		  checkEval(String(f.call({}) === o), "true");
});

testCase(4, function () {
function F() { this.v = 1; this.g = () => this.v; }
		  checkEval(String(new F().g()), "1");
});

testCase(5, function () {
class C { constructor() { this.v = 2; } m() { return () => this.v; } }
		  checkEval(String(new C().m()()), "2");
});

testCase(6, function () {
class A { m() { return 1; } }
		  class B extends A { n() { return (() => super.m())(); } }
		  checkEval(String(new B().n()), "1");
});

testCase(7, function () {
class A { m() { return 1; } }
		  class B extends A { constructor() { super(); this.f = () => super.m(); } }
		  checkEval(String(new B().f()), "1");
});

testCase(8, function () {
var o = {m() { return (() => super.toString)(); }}; checkEval(typeof o.m(), "function");
});

testCase(9, function () {
var seen; function F() { (() => { seen = new.target; })(); }
		  new F(); checkEval(String(seen === F), "true");
});

testCase(10, function () {
var seen; function F() { (() => { seen = new.target; })(); }
		  F(); checkEval(String(seen), "undefined");
});

;__ce.end(undefined);
