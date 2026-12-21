/*---
description: go-quickjs TestDirectEvalInheritsTheCallSiteContext
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class A { m() { return 1 } } class B extends A { x = eval("super.m()") }
		  checkEval(String(new B().x), "1");
});

testCase(1, function () {
class B {} class D extends B { constructor() { eval("super()"); return this } }
		  checkEval(String(new D() instanceof D), "true");
});

testCase(2, function () {
class A { static m() { return 2 } } class B extends A { static x = eval("super.m()") }
		  checkEval(String(B.x), "2");
});

testCase(3, function () {
var executed = false; var A = class {};
		  var C = class extends A { x = eval("executed = true; () => super()[0]") };
		  try { new C() } catch (e) {} checkEval(String(executed), "false");
});

testCase(4, function () {
class A { m() { return 2 } } class B extends A { m() { return eval("eval('super.m()')") + 1 } }
		  checkEval(String(new B().m()), "3");
});

testCase(5, function () {
class A { constructor() { this.p = 1 } } class B extends A { constructor() { eval("eval('super()')") } }
		  checkEval(String(new B().p), "1");
});

testCase(6, function () {
class A { m() { return 2 } } class B extends A { m() { return eval("(() => eval('super.m()'))()") } }
		  checkEval(String(new B().m()), "2");
});

testCase(7, function () {
checkThrows("SyntaxError", "var A = class {}; var C = class extends A { x = eval(\"() => super()[0]\") }; new C()");
});

testCase(8, function () {
checkThrows("SyntaxError", "function f() { return eval(\"super.x\") } f()");
});

testCase(9, function () {
checkThrows("SyntaxError", "eval(\"super.x\")");
});

testCase(10, function () {
checkThrows("SyntaxError", "class A { m() {} } class B extends A { m() { return eval(\"(function () { return eval('super.m()') })()\") } } new B().m()");
});

testCase(11, function () {
checkThrows("SyntaxError", "class A {} class B extends A { m() { return eval(\"eval('super()')\") } } new B().m()");
});

testCase(12, function () {
checkThrows("SyntaxError", "eval(\"eval('super.x')\")");
});

testCase(13, function () {
checkThrows("SyntaxError", "eval(\"eval('super()')\")");
});

testCase(14, function () {
checkThrows("SyntaxError", "function f() { return eval(\"new.target\") } \"ok\"; eval(\"new.target\")");
});

;__ce.end(undefined);
