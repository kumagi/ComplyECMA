/*---
description: go-quickjs TestPrivateMembersAreMembers
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class B { constructor(seal) { if (seal) Object.preventExtensions(this) } }
		  class C extends B {
		    #v
		    constructor(seal) { super(seal); this.#v = 42 }
		    val() { return this.#v }
		  }
		  var out = [new C(false).val()]
		  try { new C(true) } catch (e) { out.push(e.constructor.name) }
		  checkEval(out.join(","), "42,TypeError");
});

testCase(1, function () {
checkEval((0, eval)("class B { constructor() { Object.preventExtensions(this) } }\n\t\t  class C extends B { #m() {} }\n\t\t  try { new C(); \"no throw\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(2, function () {
checkEval((0, eval)("class B { constructor() { return Object.preventExtensions({}) } }\n\t\t  class C extends B { #x = 1 }\n\t\t  try { new C(); \"no throw\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(3, function () {
checkEval((0, eval)("class C { static #m() {} static assign() { this.#m = 0 } }\n\t\t  try { C.assign(); \"no throw\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(4, function () {
class C {
		    #m() { return 1 }
		    assign() { this.#m = 0 }
		    call() { return this.#m() }
		  }
		  var c = new C()
		  var out = [c.call()]
		  try { c.assign() } catch (e) { out.push(e.constructor.name) }
		  checkEval(out.join(","), "1,TypeError");
});

testCase(5, function () {
class C { #x = 1; get() { return this.#x } set(v) { this.#x = v; return this.#x } }
		  var c = new C(); checkEval([c.get(), c.set(5)].join(","), "1,5");
});

testCase(6, function () {
class C { static #x = 1; static set(v) { C.#x = v; return C.#x } }
		  checkEval(String(C.set(5)), "5");
});

testCase(7, function () {
class C {
		    get #a() { return 1 }
		    set #a(v) { this.v = v }
		    go() { this.#a = 7; return [this.#a, this.v].join("/") }
		  }
		  checkEval(new C().go(), "1/7");
});

;__ce.end(undefined);
