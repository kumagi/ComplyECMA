/*---
description: go-quickjs TestDirectEval
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function f() { var x = 1; return eval("x") } checkEval(String(f()), "1");
});

testCase(1, function () {
function f() { var x = 1; eval("x = 2"); return x } checkEval(String(f()), "2");
});

testCase(2, function () {
function f() { let y = 3; return eval("y") } checkEval(String(f()), "3");
});

testCase(3, function () {
function f() { const c = 4; return eval("c") } checkEval(String(f()), "4");
});

testCase(4, function () {
function f(p) { return eval("p") } checkEval(String(f(5)), "5");
});

testCase(5, function () {
function outer() { var a = 6; function inner() { return eval("a") } return inner() }
		  checkEval(String(outer()), "6");
});

testCase(6, function () {
function f() { var x = 7; return eval("(function () { return x })()") } checkEval(String(f()), "7");
});

testCase(7, function () {
function f(x) { return eval("(function () { return () => x })") } var a = f(7), b = f(8); checkEval(a()() + "," + b()(), "7,8");
});

testCase(8, function () {
function f() { var a = 8; return eval("eval(\"a\")") } checkEval(String(f()), "8");
});

testCase(9, function () {
function f() { var a = 9; return eval("(function () { return eval(\"a\") })()") }
		  checkEval(String(f()), "9");
});

testCase(10, function () {
var o = {m() { return eval("this") }}; checkEval(String(o.m() === o), "true");
});

testCase(11, function () {
function F() { return eval("new.target") } checkEval(String(new F() === F), "true");
});

testCase(12, function () {
function f() { return eval("new.target") } checkEval(String(f()), "undefined");
});

testCase(13, function () {
function f(a, b) { return eval("arguments.length") } checkEval(String(f(1, 2, 3)), "3");
});

testCase(14, function () {
function f() { var a = arguments; eval("a = [9]"); return a[0] } checkEval(String(f(3)), "9");
});

testCase(15, function () {
function f() { var a = arguments; eval("arguments = [9]"); return a[0] + ":" + arguments[0] } checkEval(f(3), "3:9");
});

testCase(16, function () {
function f() { var a = arguments; return eval("a === arguments") + ":" + a[0] } checkEval(f(3), "true:3");
});

testCase(17, function () {
class A { m() { return 10 } }
		  class B extends A { n() { return eval("super.m()") } } checkEval(String(new B().n()), "10");
});

testCase(18, function () {
class C { #p = 11; m() { return eval("this.#p") } } checkEval(String(new C().m()), "11");
});

testCase(19, function () {
checkEval((function () { "use strict"; return eval("this") === undefined ? "undefined" : "other" })(), "undefined");
});

testCase(22, function () {
checkEval(String(eval("1 + 1")), "2");
});

testCase(23, function () {
checkEval(String(eval(42)), "42");
});

testCase(26, function () {
eval("function h() { return 12 }"); checkEval(String(h()), "12");
});

testCase(27, function () {
checkEval((function () { "use strict"; eval("var z = 3"); return typeof z })(), "undefined");
});

testCase(28, function () {
checkEval((function () { "use strict"; return eval("var z = 3; z") })(), "3");
});

testCase(30, function () {
function f() { eval("var y = 2"); return typeof y } checkEval(f(), "number");
});

testCase(31, function () {
checkThrows("TypeError", function () {
function f() { const c = 1; eval("c = 2") } f()
});
});

testCase(32, function () {
checkThrows("SyntaxError", "eval(\"(\")");
});

testCase(33, function () {
checkThrows("SyntaxError", "function f() { eval(\"var 1 = 2\") } f()");
});

;__ce.end(undefined);
