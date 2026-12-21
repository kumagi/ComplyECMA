/*---
description: go-quickjs TestDiscardedUpdates
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var i = 0; i++; checkEval(i, "1");
});

testCase(1, function () {
var i = 0; i--; checkEval(i, "-1");
});

testCase(2, function () {
var i = 0; for (var n = 0; n < 3; i++) n++; checkEval(i, "3");
});

testCase(3, function () {
var s = "5"; s++; checkEval(typeof s + ":" + s, "number:6");
});

testCase(4, function () {
var b = 1n; b++; checkEval(typeof b + ":" + b, "bigint:2");
});

testCase(5, function () {
var o = {valueOf() { return 7 }}; o++; checkEval(o, "8");
});

testCase(6, function () {
checkEval((0, eval)("try { var x = Symbol(); x++; \"no throw\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(7, function () {
checkEval((0, eval)("try { var x = {toString() { throw new RangeError() }, valueOf: null }; x++ }\n\t\t  catch (e) { e.constructor.name }"), "RangeError");
});

testCase(8, function () {
var log = []
		  var o = {_v: 1, get v() { log.push("get"); return this._v },
		           set v(x) { log.push("set " + x); this._v = x }}
		  o.v++
		  checkEval(log.join("|") + "=" + o._v, "get|set 2=2");
});

testCase(9, function () {
var o = {a: {b: 1}}; o.a.b++; checkEval(o.a.b, "2");
});

testCase(10, function () {
var k = 0, o = [10]
		  o[k++]++
		  checkEval([o[0], k].join(), "11,1");
});

testCase(11, function () {
class C { #n = 1; bump() { this.#n++; return this.#n } }
		  checkEval(new C().bump(), "2");
});

testCase(12, function () {
var o = {x: 1}; with (o) { x++ }; checkEval(o.x, "2");
});

testCase(13, function () {
var fns = []
		  for (let i = 0; i < 3; i++) fns.push(() => i)
		  checkEval(fns.map(f => f()).join(), "0,1,2");
});

testCase(14, function () {
function outer() { var n = 0; function bump() { n++ }; bump(); bump(); return n }
		  checkEval(outer(), "2");
});

testCase(15, function () {
g = 1; g++; checkEval(g, "2");
});

testCase(16, function () {
var i = 0; var a = i++; checkEval([a, i].join(), "0,1");
});

testCase(17, function () {
var i = 0; var a = ++i; checkEval([a, i].join(), "1,1");
});

testCase(18, function () {
var i = 0; (i++, i++); checkEval(i, "2");
});

testCase(19, function () {
var i = 0; var r = (i++, i++); checkEval([r, i].join(), "1,2");
});

testCase(20, function () {
var i = 0; var a = [i++, i++]; checkEval([a.join(), i].join(":"), "0,1:2");
});

testCase(21, function () {
checkEval((0, eval)("try { const c = 1; c++; \"no throw\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(22, function () {
checkEval((0, eval)("\"use strict\"\n\t\t  try { undeclaredName++; \"no throw\" } catch (e) { e.constructor.name }"), "ReferenceError");
});

;__ce.end(undefined);
