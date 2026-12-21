/*---
description: go-quickjs TestWithVarStoreLeavesTheStackAlone
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {value: "v"}
		  with (o) { var value = "assigned" }
		  checkEval(o.value + "," + typeof value, "assigned,undefined");
});

testCase(1, function () {
var o = {p1: "a", value: "v"}
		  var seen = []
		  for (var prop in o) { with (o) { var value = "x"; seen.push(prop) } }
		  checkEval(seen.join(), "p1,value");
});

testCase(2, function () {
var o = {p1: "a", value: "v"}
		  var n = 0
		  for (var prop in o) { n++; with (o) { var value = "x" } }
		  checkEval(String(n), "2");
});

testCase(3, function () {
var o = {p1: "a"}
		  var seen = []
		  for (var prop in o) { with (o) { var q = 1; seen.push(prop) } }
		  checkEval(seen.join() + "," + q, "p1,1");
});

testCase(4, function () {
var o = {a: 1, b: 2}
		  var pairs = []
		  for (var i in o) { for (var j in o) { with (o) { var a = 9; pairs.push(i + j) } } }
		  checkEval(pairs.join(), "aa,ab,ba,bb");
});

;__ce.end(undefined);
