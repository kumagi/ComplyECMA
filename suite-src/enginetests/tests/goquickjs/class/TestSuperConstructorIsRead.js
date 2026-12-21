/*---
description: go-quickjs TestSuperConstructorIsRead
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var custom = {}
		  function P() { return custom }
		  var value
		  class C extends P { constructor() { value = super() } }
		  new C(); checkEval(String(value === custom), "true");
});

testCase(1, function () {
class B {}
		  var same
		  class C extends B { constructor() { same = super() === this } }
		  new C(); checkEval(String(same), "true");
});

testCase(2, function () {
class B { constructor() { this.v = 1 } }
		  class D { constructor() { this.v = 2 } }
		  class C extends B { constructor() { super() } }
		  Object.setPrototypeOf(C, D)
		  checkEval(String(new C().v), "2");
});

testCase(3, function () {
var evaluated = false, caught
		  class C extends Object {
		    constructor() { try { super(evaluated = true) } catch (e) { caught = e } }
		  }
		  Object.setPrototypeOf(C, parseInt)
		  try { new C() } catch (e) {}
		  checkEval((caught && caught.constructor.name) + "," + evaluated, "TypeError,true");
});

testCase(4, function () {
class B { constructor() { this.v = 3 } }
		  class C extends B { constructor() { (() => super())() } }
		  checkEval(String(new C().v), "3");
});

;__ce.end(undefined);
