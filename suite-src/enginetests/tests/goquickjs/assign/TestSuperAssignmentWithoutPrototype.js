/*---
description: go-quickjs TestSuperAssignmentWithoutPrototype
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var count = 0
		  class C { static m() { super.x = count += 1 } }
		  Object.setPrototypeOf(C, null)
		  var caught = ""
		  try { C.m() } catch (e) { caught = e.constructor.name }
		  checkEval(caught + "," + count, "TypeError,1");
});

testCase(1, function () {
var count = 0
		  class C { static m() { super[0] = count += 1 } }
		  Object.setPrototypeOf(C, null)
		  var caught = ""
		  try { C.m() } catch (e) { caught = e.constructor.name }
		  checkEval(caught + "," + count, "TypeError,1");
});

testCase(2, function () {
checkEval((0, eval)("class C { static m() { return super.x } }\n\t\t  Object.setPrototypeOf(C, null)\n\t\t  try { C.m(); \"no error\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(3, function () {
var count = 0
		  class C { static m() { return super[(count += 1, "x")] } }
		  Object.setPrototypeOf(C, null)
		  var caught = ""
		  try { C.m() } catch (e) { caught = e.constructor.name }
		  checkEval(caught + "," + count, "TypeError,1");
});

testCase(4, function () {
class A {}
		  class B extends A { static m() { super.x = 5 } }
		  B.m(); checkEval(B.x + "," + String(Object.getPrototypeOf(B).x), "5,undefined");
});

;__ce.end(undefined);
