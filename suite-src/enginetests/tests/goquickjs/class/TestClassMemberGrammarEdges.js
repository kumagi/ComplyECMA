/*---
description: go-quickjs TestClassMemberGrammarEdges
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class A { get
		  *a() {} }
		  checkEval(String(new A().hasOwnProperty("get")) + "," + A.prototype.hasOwnProperty("a"), "true,true");
});

testCase(1, function () {
class B { static get
		  *a() {} }
		  checkEval(String(B.hasOwnProperty("get")) + "," + B.prototype.hasOwnProperty("a"), "true,true");
});

testCase(2, function () {
class D { set
		  *a() {} }
		  checkEval(String(new D().hasOwnProperty("set")), "true");
});

testCase(3, function () {
class C { get x() { return 1 } }; checkEval(String(new C().x), "1");
});

testCase(4, function () {
class C { set x(v) { this.v = v } }
		  var c = new C(); c.x = 2; checkEval(String(c.v), "2");
});

testCase(5, function () {
class C { get = 1 }; checkEval(String(new C().get), "1");
});

testCase(6, function () {
checkEval((0, eval)("try { eval(\"class C extends () => {} {}\"); \"no error\" }\n\t\t  catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(7, function () {
checkEval((0, eval)("try { eval(\"class C extends async () => {} {}\"); \"no error\" }\n\t\t  catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(8, function () {
checkEval((0, eval)("try { eval(\"class C extends (() => {}) {}\"); \"no error\" }\n\t\t  catch (e) { e.constructor.name }"), "TypeError");
});

testCase(9, function () {
checkEval((0, eval)("try { eval(\"class C extends [() => {}] {}\"); \"no error\" }\n\t\t  catch (e) { e.constructor.name }"), "TypeError");
});

testCase(10, function () {
class C extends Object {}; checkEval(String(new C() instanceof Object), "true");
});

;__ce.end(undefined);
