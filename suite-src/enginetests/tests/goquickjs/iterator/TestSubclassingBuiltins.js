/*---
description: go-quickjs TestSubclassingBuiltins
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class E extends Error { constructor(m) { super(m); } }
		  var e = new E("boom");
		  checkEval([e.message, e instanceof Error, e instanceof E].join(","), "boom,true,true");
});

testCase(1, function () {
class A extends Array {}
		  var a = new A(); a.push(1); checkEval([a.length, a instanceof Array].join(","), "1,true");
});

testCase(2, function () {
class T extends TypeError {}
		  var e = new T("x"); checkEval([e.message, e instanceof TypeError, e instanceof Error].join(","), "x,true,true");
});

testCase(3, function () {
class S extends Set {} var s = new S([1,2]);
		  checkEval([s.size, s instanceof Set, s instanceof S].join(","), "2,true,true");
});

testCase(4, function () {
class M extends Map {} var m = new M(); m.set(1, 2);
		  checkEval([m.get(1), m instanceof M].join(","), "2,true");
});

testCase(5, function () {
class R extends RegExp {} var r = new R("a+");
		  checkEval([r.test("aaa"), r instanceof R].join(","), "true,true");
});

testCase(6, function () {
class D extends Date {} var d = new D(0);
		  checkEval([d.getTime(), d instanceof D].join(","), "0,true");
});

testCase(7, function () {
class U extends Uint8Array {} var u = new U(3); u[0] = 7;
		  checkEval([u.length, u[0], u instanceof U].join(","), "3,7,true");
});

testCase(8, function () {
class P extends Promise {} checkEval(String(new P(r => r(1)) instanceof P), "true");
});

testCase(9, function () {
class B { constructor() { this.nt = new.target.name; } } class D extends B {}
		  checkEval(new D().nt, "D");
});

testCase(10, function () {
class B { constructor() { this.nt = new.target.name; } } checkEval(new B().nt, "B");
});

testCase(11, function () {
class A { constructor() { this.a = 1; } }
		  class B extends A { constructor() { super(); this.b = 2; } }
		  var o = new B(); checkEval(o.a + "," + o.b, "1,2");
});

testCase(12, function () {
class A { constructor() { this.v = 1; } } class B extends A {} class C extends B {}
		  checkEval(String(new C().v), "1");
});

testCase(13, function () {
function F() { this.x = 1; } class G extends F {} checkEval(String(new G().x), "1");
});

testCase(14, function () {
class A { constructor() { return {custom: 1}; } } class B extends A {}
		  checkEval(String(new B().custom), "1");
});

;__ce.end(undefined);
