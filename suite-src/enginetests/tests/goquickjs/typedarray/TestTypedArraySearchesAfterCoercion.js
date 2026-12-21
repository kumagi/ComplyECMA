/*---
description: go-quickjs TestTypedArraySearchesAfterCoercion
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var ta = new Int8Array(1)
		var detaching = {valueOf: function () { ta.buffer.transfer(); return 0 }}
		checkEval(String(ta.includes(0, detaching)), "false");
});

testCase(1, function () {
var ta = new Int8Array(1)
		var detaching = {valueOf: function () { ta.buffer.transfer(); return 0 }}
		checkEval(String(ta.includes(undefined, detaching)), "true");
});

testCase(2, function () {
var ta = new Int8Array(1)
		var detaching = {valueOf: function () { ta.buffer.transfer(); return 0 }}
		checkEval(String(ta.indexOf(0, detaching)), "-1");
});

testCase(3, function () {
var ta = new Int8Array(1)
		var detaching = {valueOf: function () { ta.buffer.transfer(); return 0 }}
		checkEval(String(ta.indexOf(undefined, detaching)), "-1");
});

testCase(4, function () {
var ta = new Int8Array(1)
		var detaching = {valueOf: function () { ta.buffer.transfer(); return 0 }}
		checkEval(String(ta.lastIndexOf(undefined, detaching)), "-1");
});

testCase(5, function () {
var t = new Int8Array(0)
		  var counted = 0
		  var fi = {valueOf: function () { counted++; return 0 }}
		  checkEval(String(t.includes(0, fi)) + "," + String(t.indexOf(0, fi)) + "," + counted, "false,-1,0");
});

testCase(6, function () {
var t = new Int8Array([1,2,3,2]);
		  checkEval([t.indexOf(2), t.indexOf(2, 2), t.lastIndexOf(2), t.lastIndexOf(2, 2),
		   t.includes(1, 1)].join(","), "1,3,3,1,false");
});

testCase(7, function () {
var t = new Int8Array([1,2,3]);
		  checkEval([t.indexOf(3, -1), t.indexOf(1, -1), t.lastIndexOf(1, -3)].join(","), "2,-1,0");
});

testCase(8, function () {
var t = new Int8Array([1,2,3]);
		  checkEval([t.indexOf(3, Infinity), t.indexOf(3, -Infinity),
		   t.lastIndexOf(3, -Infinity)].join(","), "-1,2,-1");
});

;__ce.end(undefined);
