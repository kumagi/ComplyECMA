/*---
description: go-quickjs TestFunctionExpressionSelfName
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var probe
		  var func = function f(_ = (probe = function () { return f })) {}
		  func(); checkEval(String(probe() === func), "true");
});

testCase(1, function () {
var probe
		  var func = function f() { probe = function () { return f } }
		  func(); checkEval(String(probe() === func), "true");
});

testCase(2, function () {
var func = function f() { f = null; return f === func }
		  checkEval(String(func()), "true");
});

testCase(3, function () {
var set
		  var func = function f(_ = (set = function () { f = null })) { return f }
		  var before = func(); set(); var after = func()
		  checkEval(String(before === func && after === func), "true");
});

testCase(4, function () {
var func = function f() { "use strict"; try { f = null; return "no error" }
		    catch (e) { return e.constructor.name } }
		  checkEval(func(), "TypeError");
});

testCase(5, function () {
var probe
		  var func = function n() { var n; probe = function () { return n } }
		  func(); checkEval(String(probe()), "undefined");
});

testCase(6, function () {
var probe
		  var func = function f() { let f = 1; probe = function () { return f } }
		  func(); checkEval(String(probe()), "1");
});

testCase(7, function () {
var func = function f(f) { return f }; checkEval(String(func(3)), "3");
});

;__ce.end(undefined);
