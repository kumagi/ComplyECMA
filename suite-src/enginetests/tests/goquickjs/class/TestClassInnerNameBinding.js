/*---
description: go-quickjs TestClassInnerNameBinding
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("class C { m() { C = 42 } }\n\t\t  try { new C().m(); \"no error\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(1, function () {
checkEval((0, eval)("try { new (class C { constructor() { C = 42 } }); \"no error\" }\n\t\t  catch (e) { e.constructor.name }"), "TypeError");
});

testCase(2, function () {
checkEval((0, eval)("class C { get x() { C = 42 } }\n\t\t  try { new C().x; \"no error\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(3, function () {
checkEval((0, eval)("class C { static m() { C = 42 } }\n\t\t  try { C.m(); \"no error\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(4, function () {
var Cv = class C { m() { return C === Cv } }
		  checkEval(String(new Cv().m()), "true");
});

testCase(5, function () {
var Cv = class C { constructor() { this.ok = C === Cv } }
		  checkEval(String(new Cv().ok), "true");
});

testCase(6, function () {
class C { m() { return C } }
		  var saved = C; C = 1; checkEval(String(new saved().m() === saved), "true");
});

testCase(7, function () {
checkEval((0, eval)("try { var x = (class x extends x {}); \"no error\" }\n\t\t  catch (e) { e.constructor.name }"), "ReferenceError");
});

testCase(8, function () {
var Cv = class { m() { Cv = 1; return "assigned" } }
		  checkEval(new Cv().m() + "," + Cv, "assigned,1");
});

;__ce.end(undefined);
