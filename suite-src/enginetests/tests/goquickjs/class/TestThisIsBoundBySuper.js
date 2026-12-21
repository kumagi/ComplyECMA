/*---
description: go-quickjs TestThisIsBoundBySuper
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("class B {} class D extends B { constructor() { this.x; super(); } }\n\t\t  try { new D() } catch (e) { e.constructor.name }"), "ReferenceError");
});

testCase(1, function () {
checkEval((0, eval)("class B {} class D extends B { constructor() { super(); super(); } }\n\t\t  try { new D() } catch (e) { e.constructor.name }"), "ReferenceError");
});

testCase(2, function () {
checkEval((0, eval)("class B {} class D extends B { constructor() {} }\n\t\t  try { new D() } catch (e) { e.constructor.name }"), "ReferenceError");
});

testCase(3, function () {
class B {} class D extends B {
		    constructor() { var f = () => this; var n;
		      try { f() } catch (e) { n = e.constructor.name } super(); this.n = n; }
		  } checkEval(new D().n, "ReferenceError");
});

testCase(4, function () {
class B {} class D extends B {} checkEval(String(new D() instanceof D), "true");
});

testCase(5, function () {
class B { constructor() { this.a = 1; } }
		  class D extends B { b = 2; constructor() { super(); this.c = 3; } }
		  var d = new D(); checkEval([d.a, d.b, d.c].join(","), "1,2,3");
});

testCase(6, function () {
class D extends Array { constructor() { super(1, 2); } } checkEval(new D().join(","), "1,2");
});

testCase(7, function () {
class B { constructor() { this.x = 1; } } checkEval(String(new B().x), "1");
});

;__ce.end(undefined);
