/*---
description: go-quickjs TestTypedArrayMethodDetails
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = new Int8Array([1, 2, 3])
		  var sep = {toString: function () { a.buffer.transfer(); return "," }}
		  checkEval(a.join(sep), ",,");
});

testCase(1, function () {
checkEval(new Int8Array([1, 2, 3]).join("-"), "1-2-3");
});

testCase(2, function () {
checkEval(new Int8Array(0).join(","), "");
});

testCase(3, function () {
var calls = 0
		  var a = new Int8Array([1, 2, 3, 4])
		  a.constructor = {get [Symbol.species]() { throw new RangeError() }}
		  try { a.map(function () { calls++; return 0 }) } catch (e) {}
		  checkEval(String(calls), "0");
});

testCase(4, function () {
checkEval(new Int8Array([1, 2, 3]).map(function (x) { return x * 2 }).join(","), "2,4,6");
});

testCase(5, function () {
var calls = 0
		  var a = new Int8Array([1, 2, 3, 4])
		  a.constructor = {get [Symbol.species]() { throw new RangeError() }}
		  try { a.filter(function () { calls++; return true }) } catch (e) {}
		  checkEval(String(calls), "4");
});

testCase(6, function () {
checkEval(new Int8Array([1, 2, 3, 4]).filter(function (x) { return x % 2 === 0 }).join(","), "2,4");
});

testCase(7, function () {
var a = new Float64Array([1, 0, -0, 2]).sort();
		  checkEval([1 / a[0], 1 / a[1], a[2], a[3]].join(","), "-Infinity,Infinity,1,2");
});

testCase(8, function () {
checkEval(new Float64Array([3, NaN, 1, 2]).sort().join(","), "1,2,3,NaN");
});

testCase(9, function () {
checkEval(new Int32Array([10, 9]).sort().join(","), "9,10");
});

testCase(10, function () {
var ab = new ArrayBuffer(16)
		  var ta = new Float64Array(ab, 8, 1)
		  var log = []
		  ta.constructor = {[Symbol.species]: function (b, off, len) {
		    log.push(b === ab, off, len)
		    return new Float64Array(0)
		  }}
		  ta.subarray(1, {valueOf: function () { ab.transfer(); return 0 }})
		  checkEval(log.join(","), "true,16,0");
});

testCase(11, function () {
var a = new Int8Array([1, 2, 3, 4]); checkEval(a.subarray(3, 1).length, "0");
});

testCase(12, function () {
var a = new Int8Array([1, 2, 3, 4]); checkEval(a.subarray(1, 3).join(","), "2,3");
});

;__ce.end(undefined);
