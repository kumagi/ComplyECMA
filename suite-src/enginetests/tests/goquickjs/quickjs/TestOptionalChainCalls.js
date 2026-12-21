/*---
description: go-quickjs TestOptionalChainCalls
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = {b: function () { return this._b }, _b: {c: 42}};checkEval(String(a?.b().c), "42");
});

testCase(1, function () {
var a = {b: function () { return this._b }, _b: {c: 42}};checkEval(String((a?.b)().c), "42");
});

testCase(2, function () {
var a = {b: function () { return this._b }, _b: {c: 42}};checkEval(String(a.b?.().c), "42");
});

testCase(3, function () {
var a = {b: function () { return this._b }, _b: {c: 42}};checkEval(String((a.b)?.().c), "42");
});

testCase(4, function () {
var a = {b: function () { return this._b }, _b: {c: 42}};checkEval(String(a?.b?.().c), "42");
});

testCase(5, function () {
var a = {b: function () { return this._b }, _b: {c: 42}};checkEval(String((a?.b)?.().c), "42");
});

testCase(6, function () {
checkEval((0, eval)("var a = null\n\t\t  try { (a?.b)(); \"no error\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(7, function () {
var a = null; checkEval(String((a?.b)?.()), "undefined");
});

testCase(8, function () {
var o = {m: function () { return arguments.length }}
		  checkEval(String(o.m?.(...[1, 2])), "2");
});

testCase(9, function () {
var o = {m: function () { return arguments.length }}
		  checkEval(String(o?.m(...[1, 2, 3])), "3");
});

testCase(10, function () {
function f() { return arguments.length }
		  var g = f; checkEval(String(g?.(...[1, 2])), "2");
});

testCase(11, function () {
var out
		  class B { constructor() { this.a = 7 } }
		  class C extends B { constructor() { out = String(super()?.a) } }
		  new C(); checkEval(out, "7");
});

testCase(12, function () {
var out
		  class B {}
		  class C extends B { constructor() { out = String(super()?.a) } }
		  new C(); checkEval(out, "undefined");
});

;__ce.end(undefined);
