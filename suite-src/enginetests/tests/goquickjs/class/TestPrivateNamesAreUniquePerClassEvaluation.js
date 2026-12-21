/*---
description: go-quickjs TestPrivateNamesAreUniquePerClassEvaluation
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("function make() { return class { #x = 1; static read(o) { return o.#x } } }\n\t\t  var A = make(), B = make();\n\t\t  try { A.read(new B()) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(1, function () {
function make() { return class { #x = 1; static read(o) { return o.#x } } }
		  var A = make(); checkEval(String(A.read(new A())), "1");
});

testCase(2, function () {
class O {
		    #x = 1;
		    static probe(o) {
		      class I { #x = 2; static read(v) { return v.#x } }
		      try { return String(I.read(o)) } catch (e) { return e.constructor.name }
		    }
		  }
		  checkEval(O.probe(new O()), "TypeError");
});

testCase(3, function () {
class C { #m() {} static probe(o) {
		    try { o.#m() } catch (e) { return e.constructor.name }
		  } }
		  checkEval(C.probe(Object.create(C.prototype)), "TypeError");
});

testCase(4, function () {
class C { get #g() { return 1 } static probe(o) {
		    try { o.#g } catch (e) { return e.constructor.name }
		  } }
		  checkEval(C.probe(Object.create(C.prototype)), "TypeError");
});

testCase(5, function () {
class C { #m() { return 1 } static has(o) { return #m in o } }
		  checkEval([C.has(new C()), C.has(Object.create(C.prototype))].join(","), "true,false");
});

testCase(6, function () {
class A { constructor() { this.probe = D.check(this) } }
		  class D extends A {
		    #m() {}
		    constructor() { super() }
		    static check(o) {
		      try { o.#m(); return "installed" } catch (e) { return "not yet" }
		    }
		  }
		  checkEval(new D().probe, "not yet");
});

testCase(7, function () {
class A { constructor() {} }
		  class D extends A { #m() { return 7 } constructor() { super() }
		    read() { return this.#m() } }
		  checkEval(String(new D().read()), "7");
});

testCase(8, function () {
class C { #m() {} static same(a, b) { return a.#m === b.#m } }
		  checkEval(String(C.same(new C(), new C())), "true");
});

testCase(9, function () {
class C { #m() {} static w(o) {
		    try { o.#m = 1 } catch (e) { return e.constructor.name }
		  } }
		  checkEval(C.w(new C()), "TypeError");
});

testCase(10, function () {
class C { #x = 1; static swap(o) { o.#x = 5; return o.#x } }
		  checkEval(String(C.swap(new C())), "5");
});

testCase(11, function () {
class C { get #g() { return 1 } #m() {} #f = 1 }
		  var o = new C();
		  checkEval([Object.getOwnPropertyNames(C.prototype).join("|"),
		   Object.getOwnPropertyNames(o).length,
		   Object.getOwnPropertySymbols(o).length,
		   JSON.stringify(o)].join(","), "constructor,0,0,{}");
});

testCase(12, function () {
class C { static #s = 1; static #m() { return 2 } static get #g() { return 3 }
		    static read() { return [C.#s, C.#m(), C.#g].join(",") } }
		  checkEval(C.read(), "1,2,3");
});

testCase(13, function () {
class C {
		    #outer = "outer";
		    Inner = class { #inner = 1; read(o) { return o.#outer } }
		  }
		  var c = new C(); checkEval(new c.Inner().read(c), "outer");
});

testCase(14, function () {
class A { hi() { return "a" } }
		  class B extends A { #m() { return super.hi() } read() { return this.#m() } }
		  checkEval(new B().read(), "a");
});

;__ce.end(undefined);
