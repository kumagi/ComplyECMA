/*---
description: go-quickjs TestDirectEvalNewTargetScope
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("var f = () => eval(\"new.target\")\n\t\t  try { f(); \"no error\" } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(1, function () {
function g() { return (() => eval("String(new.target)"))() }
		  checkEval(g(), "undefined");
});

testCase(2, function () {
function C() { return (() => eval("new.target"))() }
		  checkEval(String(new C() === C), "true");
});

testCase(3, function () {
function g() { return eval("String(new.target)") }
		  checkEval(g(), "undefined");
});

testCase(4, function () {
checkEval((0, eval)("var f = () => eval(\"eval('new.target')\")\n\t\t  try { f(); \"no error\" } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(5, function () {
function g() { return eval("eval('String(new.target)')") }
		  checkEval(g(), "undefined");
});

;__ce.end(undefined);
