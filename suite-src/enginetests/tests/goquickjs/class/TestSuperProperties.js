/*---
description: go-quickjs TestSuperProperties
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {m() { super.x = 8; return this.x }}; checkEval(String(o.m()), "8");
});

testCase(1, function () {
class X {} class Y extends X { m() { super.a = 1; return this.a } }
		  checkEval(String(new Y().m()), "1");
});

testCase(2, function () {
class A { set p(v) { this.got = v } }
		  class B extends A { m() { super.p = 5; return this.got } }
		  checkEval(String(new B().m()), "5");
});

testCase(3, function () {
var o = {m() { super["k"] = 3; return this.k }}; checkEval(String(o.m()), "3");
});

testCase(4, function () {
var o = {m() { "use strict"; super.x = 8; Object.freeze(o);
		    try { super.y = 9 } catch (e) { return e.constructor.name } }};
		  checkEval(o.m(), "TypeError");
});

testCase(5, function () {
class A {} A.prototype.c = 5;
		  class B extends A { m() { return super.c++ } }
		  var b = new B(); checkEval(b.m() + "," + b.c, "5,6");
});

testCase(6, function () {
class A {} A.prototype.c = 5;
		  class B extends A { m() { return ++super.c } }
		  var b = new B(); checkEval(b.m() + "," + b.c, "6,6");
});

testCase(7, function () {
class A {} A.prototype.k = 2;
		  class B extends A { m() { return super["k"]++ } }
		  var b = new B(); checkEval(b.m() + "," + b.k, "2,3");
});

testCase(8, function () {
class A {} A.prototype.n = 1;
		  class B extends A { m() { super.n += 2; return this.n } }
		  checkEval(String(new B().m()), "3");
});

testCase(9, function () {
class A {} class B extends A { m() { super.z ??= 7; return this.z } }
		  checkEval(String(new B().m()), "7");
});

testCase(10, function () {
class C extends null { m() { try { super.x } catch (e) { return e.constructor.name } } }
		  checkEval(C.prototype.m(), "TypeError");
});

testCase(11, function () {
checkEval((0, eval)("class X { m() { return 1 } }\n\t\t  class Y extends X { m() { delete super.m } }\n\t\t  try { new Y().m() } catch (e) { e.constructor.name }"), "ReferenceError");
});

testCase(12, function () {
var log = [];
		  var o = {m() {
		    try { delete super[{toString: function () { log.push("k"); return "x" }}] }
		    catch (e) { log.push(e.constructor.name) }
		  }};
		  o.m(); checkEval(log.join(","), "ReferenceError");
});

testCase(13, function () {
checkEval((0, eval)("class Base { constructor() { throw new Error(\"base ran\") } }\n\t\t  class Derived extends Base { constructor() { delete super[(super(), 0)] } }\n\t\t  try { new Derived() } catch (e) { e.constructor.name }"), "ReferenceError");
});

testCase(14, function () {
checkEval((0, eval)("var n = null; try { delete n.x } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(15, function () {
checkEval((0, eval)("var n; try { delete n[{toString: function () { throw new RangeError() }}] }\n\t\t  catch (e) { e.constructor.name }"), "TypeError");
});

;__ce.end(undefined);
