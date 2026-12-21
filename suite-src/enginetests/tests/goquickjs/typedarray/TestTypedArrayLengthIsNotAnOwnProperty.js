/*---
description: go-quickjs TestTypedArrayLengthIsNotAnOwnProperty
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = new Int8Array(1)
		  Object.defineProperty(a, "length", {value: 4})
		  checkEval(String(a.length), "4");
});

testCase(1, function () {
var a = new Int8Array(1)
		  checkEval(String(Object.getOwnPropertyDescriptor(a, "length")), "undefined");
});

testCase(2, function () {
var a = new Int8Array(2); a.length = 5; checkEval(String(a.length), "2");
});

testCase(3, function () {
checkEval((function () { "use strict"
		   var a = new Int8Array(2)
		   try { a.length = 5; return "no throw" } catch (e) { return e.constructor.name } })(), "TypeError");
});

testCase(4, function () {
var a = new Int8Array(1)
		  Object.defineProperty(a, "length", {value: 10})
		  a[Symbol.isConcatSpreadable] = true
		  var out = [].concat(a);
		  checkEval([out.length, String(out[0]), String(out[9])].join(","), "10,0,undefined");
});

testCase(5, function () {
var n = 0
		  var a = new Int8Array([42, 43])
		  Object.defineProperty(a, "length", {get: function () { n++; return 0 }})
		  var s = a.toLocaleString();
		  checkEval([s, n].join("|"), "42,43|0");
});

testCase(6, function () {
var n = 0
		  var src = new Int8Array([1, 2])
		  Object.defineProperty(src, "length", {get: function () { n++; return 0 }})
		  var dst = new Int8Array(2)
		  dst.set(src);
		  checkEval([dst.join(","), n].join("|"), "1,2|0");
});

;__ce.end(undefined);
