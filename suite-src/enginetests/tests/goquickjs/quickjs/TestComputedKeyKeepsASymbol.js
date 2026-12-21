/*---
description: go-quickjs TestComputedKeyKeepsASymbol
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var s = Symbol("k")
		var o = {}
		o[Symbol.toPrimitive] = function () { return s }
		var x = {[o]: 44}
		  checkEval(String(Object.prototype.hasOwnProperty.call(x, s)) + "," + x[s], "true,44");
});

testCase(1, function () {
var s = Symbol("k")
		var o = {}
		o[Symbol.toPrimitive] = function () { return s }
		class C { [o] = 44 }
		  var c = new C()
		  checkEval(String(Object.prototype.hasOwnProperty.call(c, s)) + "," + c[s], "true,44");
});

testCase(2, function () {
var s = Symbol("k")
		var o = {}
		o[Symbol.toPrimitive] = function () { return s }
		class C { [o]() { return 44 } }
		  checkEval(String(new C()[s]()), "44");
});

testCase(3, function () {
var s = Symbol("k")
		var o = {}
		o[Symbol.toPrimitive] = function () { return s }
		var x = {}; x[s] = 7; checkEval(String(x[o]), "7");
});

testCase(4, function () {
var o = {}
		  o[Symbol.toPrimitive] = function () { return 1 }
		  var x = {[o]: 5}; checkEval(Object.keys(x).join() + "," + x[1], "1,5");
});

;__ce.end(undefined);
