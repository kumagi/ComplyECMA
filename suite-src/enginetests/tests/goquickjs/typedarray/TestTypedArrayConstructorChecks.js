/*---
description: go-quickjs TestTypedArrayConstructorChecks
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("var b = new ArrayBuffer(1)\n\t\t  try { new Int32Array(b) } catch (e) { e.constructor.name }"), "RangeError");
});

testCase(1, function () {
checkEval((0, eval)("var b = new ArrayBuffer(1)\n\t\t  try { new Int32Array(b, 0, undefined) } catch (e) { e.constructor.name }"), "RangeError");
});

testCase(2, function () {
checkEval((0, eval)("var b = new ArrayBuffer(8)\n\t\t  try { new Int32Array(b, 2) } catch (e) { e.constructor.name }"), "RangeError");
});

testCase(3, function () {
var b = new ArrayBuffer(5); checkEval(new Int32Array(b, 0, 1).length, "1");
});

testCase(4, function () {
var b = new ArrayBuffer(8); checkEval(new Int32Array(b).length, "2");
});

testCase(5, function () {
checkEval((0, eval)("var o = {length: 1, 0: 5}\n\t\t  o[Symbol.iterator] = {}\n\t\t  try { new Int8Array(o) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(6, function () {
checkEval((0, eval)("var o = {length: 1, 0: 5}\n\t\t  o[Symbol.iterator] = 42\n\t\t  try { new Int8Array(o) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(7, function () {
var o = {length: 1, 0: 5}
		  o[Symbol.iterator] = null
		  checkEval(new Int8Array(o).join(","), "5");
});

testCase(8, function () {
checkEval(new Int8Array({length: 2, 0: 1, 1: 2}).join(","), "1,2");
});

testCase(9, function () {
checkEval(new Int8Array([1, 2][Symbol.iterator]()).join(","), "1,2");
});

testCase(10, function () {
var a = new Int32Array(2)
		  var n = 0
		  a[5] = {valueOf: function () { n++; return 1 }}
		  checkEval(String(n), "1");
});

testCase(11, function () {
var receiver = new Int32Array(10)
		  var obj = Object.create(receiver)
		  var n = 0
		  var value = {valueOf: function () { n++; return 1 }};
		  checkEval([Reflect.set(obj, 100, value, receiver), n].join(","), "true,1");
});

;__ce.end(undefined);
