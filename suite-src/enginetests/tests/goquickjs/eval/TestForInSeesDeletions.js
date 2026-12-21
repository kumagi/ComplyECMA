/*---
description: go-quickjs TestForInSeesDeletions
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {a1: 1, b1: 2, c1: 3}
		  var out = ""
		  for (var k in o) { out += k; if (k === "a1") delete o.b1 }
		  checkEval(out, "a1c1");
});

testCase(1, function () {
var o = {a: 1, b: 2, c: 3}
		  var out = []
		  for (var k in o) { out.push(k + ":" + o[k]); delete o.c }
		  checkEval(out.join(","), "a:1,b:2");
});

testCase(2, function () {
var o = {a: 1}
		  var out = []
		  for (var k in o) { out.push(k); o.b = 2 }
		  checkEval(out.join(","), "a");
});

testCase(3, function () {
var proto = {b: "proto"}
		  var o = Object.create(proto); o.a = 1; o.b = "own"
		  var out = []
		  for (var k in o) { out.push(k + ":" + o[k]); delete o.b }
		  checkEval(out.join(","), "a:1,b:proto");
});

testCase(4, function () {
var o = {a: 1, b: 2}
		  var out = []
		  for (var k in o) { out.push(k) }
		  checkEval(out.join(","), "a,b");
});

;__ce.end(undefined);
