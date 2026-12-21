/*---
description: go-quickjs TestDirectEvalVarBelongsToTheCaller
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function f() { eval("var q = 7"); return q }
		  checkEval(f() + "," + typeof globalThis.q, "7,undefined");
});

testCase(1, function () {
function f() { eval("var q = 7")
		    return (function () { return q })() }
		  checkEval(String(f()), "7");
});

testCase(2, function () {
function f() { eval("var q = 7"); return typeof q } checkEval(f(), "number");
});

testCase(3, function () {
function f() { eval("var q = 7") } f(); checkEval(typeof q, "undefined");
});

testCase(4, function () {
function f() { var x = 1; eval("var x"); return x } checkEval(String(f()), "1");
});

testCase(5, function () {
function f() { var x = 1; eval("var x = 2"); return x }
		  checkEval(String(f()), "2");
});

testCase(6, function () {
var q = "global"
		  function f() { eval("var q = 7"); return q }
		  checkEval(f() + "," + q, "7,global");
});

testCase(7, function () {
function f() { eval("function g() { return 3 }"); return g() }
		  checkEval(String(f()), "3");
});

testCase(8, function () {
function f() { eval("var q = 7"); var gone = delete q
		    return gone + "," + typeof q }
		  checkEval(f(), "true,undefined");
});

;__ce.end(undefined);
