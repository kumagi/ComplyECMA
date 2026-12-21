/*---
description: go-quickjs TestPrivateAddedOnlyOnce
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("class B { constructor(o) { return o } }\n\t\t  class C extends B { #f = 1 }\n\t\t  var o = {}; new C(o)\n\t\t  try { new C(o); \"no throw\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(1, function () {
checkEval((0, eval)("class B { constructor(o) { return o } }\n\t\t  class C extends B { #m() {} }\n\t\t  var o = {}; new C(o)\n\t\t  try { new C(o); \"no throw\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(2, function () {
checkEval((0, eval)("class B { constructor(o) { return o } }\n\t\t  class C extends B { get #x() { return 1 } set #x(v) {} }\n\t\t  var o = {}; new C(o)\n\t\t  try { new C(o); \"no throw\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(3, function () {
class C { get #x() { return this.v } set #x(v) { this.v = v }
		    m() { this.#x = 2; return this.#x } }
		  checkEval(String(new C().m()), "2");
});

testCase(4, function () {
class C { #f = 1; #m() { return 2 }; m() { return this.#f + this.#m() } }
		  checkEval(String(new C().m()), "3");
});

testCase(5, function () {
class B { constructor(o) { return o } }
		  class C extends B { #f = 1; static read(o) { return o.#f } }
		  checkEval(String(C.read(new C({})) + "," + C.read(new C({}))), "1,1");
});

;__ce.end(undefined);
