/*---
description: go-quickjs TestStaticElementOrder
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var seq = []
		  class C {
		    static x = seq.push("first field")
		    static { seq.push("first block") }
		    static y = seq.push("second field")
		    static { seq.push("second block") }
		  }
		  checkEval(seq.join(","), "first field,first block,second field,second block");
});

testCase(1, function () {
class C { static a = 1; static { this.b = this.a + 1 } static c = this.b + 1 }
		  checkEval([C.a, C.b, C.c].join(","), "1,2,3");
});

testCase(2, function () {
var same = false, field = false, block = false, caught
		  var thrown = new Error("stop")
		  try {
		    class C {
		      static { throw thrown; same = true }
		      static x = field = true
		      static { block = true }
		    }
		  } catch (e) { caught = e }
		  checkEval([caught === thrown, same, field, block].join(","), "true,false,false,false");
});

testCase(3, function () {
class B { static m() { return "B.m" } }
		  class C extends B { static { this.r = super.m() } }
		  checkEval(C.r, "B.m");
});

testCase(4, function () {
checkEval((0, eval)("try { eval(\"class C { static { return } }\"); \"no throw\" }\n\t\t  catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(5, function () {
checkEval((0, eval)("try { eval(\"class C { static { function f() { return 1 } this.r = f() } }; C.r\") }\n\t\t  catch (e) { e.constructor.name }"), "1");
});

;__ce.end(undefined);
