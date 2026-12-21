/*---
description: go-quickjs TestDirectEvalVarShadowsAnOuterBinding
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function t() {
		    var x = 3
		    var inner = (function () { x *= (eval("var x = 2;"), 4); return x })()
		    return inner + "," + x }
		  checkEval(t(), "2,12");
});

testCase(1, function () {
function t() {
		    var x = 3
		    var inner = (function () { x = (eval("var x = 2;"), 4); return x })()
		    return inner + "," + x }
		  checkEval(t(), "2,4");
});

testCase(2, function () {
function t() {
		    var x = 3
		    var inner = (function () { eval("var x = 2;"); x = 9; return x })()
		    return inner + "," + x }
		  checkEval(t(), "9,3");
});

testCase(3, function () {
function t() {
		    var x = 3
		    var inner = (function () { eval("var x = 2;"); return x })()
		    return inner + "," + x }
		  checkEval(t(), "2,3");
});

testCase(4, function () {
function t() {
		    var x = 3
		    var inner = (function () { eval("var x;"); return String(x) })()
		    return inner + "," + x }
		  checkEval(t(), "undefined,3");
});

testCase(5, function () {
function t() { var x = 3; eval("var x"); return x } checkEval(String(t()), "3");
});

testCase(6, function () {
function t(x) { eval("var x"); return x } checkEval(String(t(5)), "5");
});

testCase(7, function () {
checkEval((0, eval)("function t() { let x; eval(\"var x;\") }\n\t\t  try { t(); \"no error\" } catch (e) { e.constructor.name }"), "SyntaxError");
});

;__ce.end(undefined);
