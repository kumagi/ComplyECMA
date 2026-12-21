/*---
description: go-quickjs TestEvalVarsBesideParameters
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function f(x, g = () => x) { eval(\"var x = 6\"); return g() + \",\" + x } f(1)"); r
;
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function f(x, g = () => x) { eval(\"var y = 2\"); return y + \",\" + eval(\"y\") + \",\" + g() } f(1)"); checkEval(r, "2,2,1");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function f(x, g = () => x) { var x; eval(\"var x = 6\"); return g() + \",\" + x } f(1)"); checkEval(r, "1,6");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function f(x, g = () => x) { x = 5; eval(\"var x = 6\"); return g() + \",\" + x } f(1)"); checkEval(r, "5,6");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function f(x, g = () => x) { eval(\"var x\"); return g() + \",\" + x } f(1)"); checkEval(r, "1,undefined");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function f(x, g = () => x) { var r = x; eval(\"var x = 6\"); x = 7; return r + \",\" + g() + \",\" + x } f(1)"); checkEval(r, "1,1,7");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function f(x, g = () => x) { eval(\"var x = 6\"); eval(\"x = 8\"); return g() + \",\" + x + \",\" + eval(\"x\") } f(1)"); checkEval(r, "1,8,8");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function f(a, g = () => arguments) { eval(\"var arguments = 5\"); return typeof g() + \",\" + arguments } f(1)"); checkEval(r, "object,5");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function f(a, g = () => arguments) { eval(\"var b = arguments[0]\"); return b + \",\" + typeof g() } f(4)"); checkEval(r, "4,object");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("(function () { \"use strict\"; function f(x, g = () => x) { eval(\"var x = 6\"); return g() + \",\" + x } return f(1) })()"); checkEval(r, "1,1");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function f(x, g = () => x, h = eval(\"var z = 3\")) { eval(\"var x = 6\"); return g() + \",\" + x + \",\" + z } f(1)"); checkEval(r, "1,6,3");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function f(x, g = eval(\"() => x\")) { eval(\"var x = 6\"); return g() + \",\" + x } f(1)"); checkEval(r, "1,6");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function* f(x, g = () => x) { eval(\"var x = 6\"); yield g() + \",\" + x; x = 7; yield g() + \",\" + x } var it = f(1); it.next().value + \";\" + it.next().value"); checkEval(r, "1,6;1,7");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("var f = (x, g = () => x) => { eval(\"var x = 6\"); return g() + \",\" + x }; f(1)"); checkEval(r, "1,6");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("var o = { m(x, g = () => x) { eval(\"var x = 6\"); return g() + \",\" + x } }; o.m(1)"); checkEval(r, "1,6");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function f(x, g = () => x) { eval(\"var x = 6\"); var h = function () { return x }; return g() + \",\" + h() } f(1)"); checkEval(r, "1,6");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function f(x, g = () => x) { var h = () => x; eval(\"var x = 6\"); return h() + \",\" + g() } f(1)"); checkEval(r, "6,1");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function f(x, g = () => x) { eval(\"var x = 6\"); var a = x; delete x; return a + \",\" + x + \",\" + g() } f(1)"); checkEval(r, "6,1,1");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function f(x, g = () => x) { eval(\"function x() {}\"); return typeof g() + \",\" + typeof x } f(1)"); checkEval(r, "number,function");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function f(x, g = () => x) { eval(\"eval('var x = 6')\"); return g() + \",\" + x } f(1)"); checkEval(r, "1,6");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("var f = function n(g = () => n) { eval(\"var n = 2\"); return typeof g() + \",\" + n }; f()"); r
;
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function f(x) { eval(\"var x = 6\"); return x + \",\" + arguments[0] } f(1)"); checkEval(r, "6,6");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function f({x}, g = () => x) { eval(\"var x = 6\"); return g() + \",\" + x } f({x: 1})"); checkEval(r, "1,6");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function f([x], g = () => x) { eval(\"var x = 6\"); return g() + \",\" + x } f([1])"); checkEval(r, "1,6");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function f(g = () => r, ...r) { eval(\"var r = 6\"); return g().length + \",\" + r } f(undefined, 1, 2)"); checkEval(r, "2,6");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function f(x, g = () => x) { with ({}) { eval(\"var x = 6\") } return g() + \",\" + x } f(1)"); checkEval(r, "1,6");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function f(x, g = () => x) { with ({x: 0}) { eval(\"var x = 6\") } return g() + \",\" + x } f(1)"); checkEval(r, "1,undefined");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function f(x, g = () => x) { { let x = 3; try { eval(\"var x = 6\") } catch (e) { return e.name } } } f(1)"); checkEval(r, "SyntaxError");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function f(x, g = () => x) { var h = () => eval(\"var x = 6\"); h(); return g() + \",\" + x } f(1)"); checkEval(r, "1,1");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function f(x, g = () => x) { eval(\"var x = 6\"); return typeof x + \",\" + (function () { return typeof x })() } f(1)"); checkEval(r, "number,number");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function f(x, y = 2, g = () => x + y) { eval(\"var x = 6; var y = 7\"); return g() + \",\" + (x + y) } f(1)"); checkEval(r, "3,13");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function f(x, g = () => x) { if (false) eval(\"var x = 6\"); return g() + \",\" + x } f(1)"); checkEval(r, "1,1");
var r; for (var k = 0; k < 30; k++) r = (0, eval)("function f(x, g = () => x) { for (var i = 0; i < 2; i++) eval(\"var x = \" + i); return g() + \",\" + x } f(1)"); checkEval(r, "1,1");

;__ce.end(undefined);
