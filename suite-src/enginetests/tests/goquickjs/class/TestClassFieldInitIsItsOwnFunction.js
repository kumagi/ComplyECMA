/*---
description: go-quickjs TestClassFieldInitIsItsOwnFunction
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class C { x = new.target } checkEval(String(new C().x), "undefined");
});

testCase(1, function () {
class C { x = (() => new.target)() } checkEval(String(new C().x), "undefined");
});

testCase(2, function () {
class C { static x = new.target } checkEval(String(C.x), "undefined");
});

testCase(3, function () {
class C { x = function () { return typeof arguments }() } checkEval(new C().x, "object");
});

testCase(4, function () {
class C { x = function () { return new.target }() } checkEval(String(new C().x), "undefined");
});

testCase(5, function () {
var e = false
		  class C { x = eval("e = true; new.target;") }
		  checkEval(String(new C().x) + "," + e, "undefined,true");
});

testCase(6, function () {
checkEval((0, eval)("var e = false\n\t\t  class C { x = eval(\"e = true; arguments;\") }\n\t\t  try { new C(); \"no throw\" } catch (err) { err.constructor.name + \",\" + e }"), "SyntaxError,false");
});

testCase(7, function () {
checkEval((0, eval)("var e = false\n\t\t  class C { x = (() => eval(\"e = true; arguments\"))() }\n\t\t  try { new C(); \"no throw\" } catch (err) { err.constructor.name + \",\" + e }"), "SyntaxError,false");
});

testCase(8, function () {
class C { x = eval("(function () { return typeof arguments })()") }
		  checkEval(new C().x, "object");
});

testCase(9, function () {
checkEval((0, eval)("try { eval(\"class C { x = arguments }\"); \"no throw\" }\n\t\t  catch (err) { err.constructor.name }"), "SyntaxError");
});

testCase(10, function () {
checkEval((0, eval)("try { eval(\"class C { static x = arguments }\"); \"no throw\" }\n\t\t  catch (err) { err.constructor.name }"), "SyntaxError");
});

;__ce.end(undefined);
