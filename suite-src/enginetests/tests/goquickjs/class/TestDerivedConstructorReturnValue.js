/*---
description: go-quickjs TestDerivedConstructorReturnValue
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("class C extends class {} { constructor() { super(); return 0 } }\n\t\t  try { new C(); \"no error\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(1, function () {
checkEval((0, eval)("class C extends class {} {\n\t\t    constructor() { super(); try { return 0 } catch (e) { return } } }\n\t\t  try { new C(); \"no error\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(2, function () {
var ran = 0
		  class C extends class {} {
		    constructor() { super(); try { return 0 } finally { ran = 1 } } }
		  var caught = ""
		  try { new C() } catch (e) { caught = e.constructor.name }
		  checkEval(caught + "," + ran, "TypeError,1");
});

testCase(3, function () {
checkEval((0, eval)("class C extends class {} { constructor() { return 0 } }\n\t\t  try { new C(); \"no error\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(4, function () {
class C extends class {} { constructor() { super(); return } }
		  checkEval(String(new C() instanceof C), "true");
});

testCase(5, function () {
class C extends class {} { constructor() { super() } }
		  checkEval(String(new C() instanceof C), "true");
});

testCase(6, function () {
class C extends class {} { constructor() { super(); return {tag: 9} } }
		  checkEval(String(new C().tag), "9");
});

testCase(7, function () {
class B { constructor() { return 0 } }
		  checkEval(String(new B() instanceof B), "true");
});

;__ce.end(undefined);
