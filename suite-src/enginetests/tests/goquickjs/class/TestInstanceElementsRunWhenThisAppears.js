/*---
description: go-quickjs TestInstanceElementsRunWhenThisAppears
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class C { f = 1; constructor() { this.g = this.f + 1 } } checkEval(String(new C().g), "2");
});

testCase(1, function () {
var order = []
		  class B { constructor() { order.push("base") } }
		  class C extends B {
		    f = order.push("field")
		    constructor() { order.push("pre"); super(); order.push("post") }
		  }
		  new C(); checkEval(order.join(","), "pre,base,field,post");
});

testCase(2, function () {
class B {}
		  class C extends B { f = 7; constructor() { (() => super())() } }
		  checkEval(String(new C().f), "7");
});

testCase(3, function () {
class B {}
		  class C extends B { f = 7; constructor() { eval("super()") } }
		  checkEval(String(new C().f), "7");
});

testCase(4, function () {
class B {}
		  class C extends B {
		    f = 1
		    constructor(x) { if (x) { super() } else { super() } }
		  }
		  checkEval(String(new C(true).f) + "," + String(new C(false).f), "1,1");
});

testCase(5, function () {
var base = 0, field = 0
		  globalThis.err = ""
		  class B { constructor() { ++base } }
		  class C extends B {
		    f = ++field
		    constructor() {
		      super()
		      var first = this
		      try { super() } catch (e) { err = e.constructor.name }
		      if (this !== first) err += ",moved"
		    }
		  }
		  var c = new C();
		  checkEval([err, base, field, c.f].join(","), "ReferenceError,2,1,1");
});

testCase(6, function () {
var f = 0
		  class B {}
		  class C extends B {
		    constructor() { super(); try { super((f++, 1)) } catch (e) {} }
		  }
		  new C(); checkEval(String(f), "1");
});

testCase(7, function () {
var f = 0
		  class B {}
		  class C extends B {
		    constructor() { super(); try { super(super(), (f++, 1)) } catch (e) {} }
		  }
		  new C(); checkEval(String(f), "0");
});

testCase(8, function () {
class B {}
		  class C extends B { f = 1; constructor() { super(); return {} } }
		  checkEval(String(new C().f), "undefined");
});

testCase(9, function () {
class C { #m() { return 5 } f = this.#m() } checkEval(String(new C().f), "5");
});

testCase(10, function () {
class B { bf = 1 }
		  class C extends B { cf = this.bf + 1 }
		  checkEval(String(new C().cf), "2");
});

testCase(11, function () {
class B { get x() { return 3 } }
		  class C extends B { f = super.x }
		  checkEval(String(new C().f), "3");
});

testCase(12, function () {
class C extends Array { f = 1 }
		  var c = new C(); checkEval([c.f, Array.isArray(c), c instanceof C].join(","), "1,true,true");
});

;__ce.end(undefined);
