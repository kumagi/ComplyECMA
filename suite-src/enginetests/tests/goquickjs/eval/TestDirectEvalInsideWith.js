/*---
description: go-quickjs TestDirectEvalInsideWith
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var out = ""
		  function f() { var o = {x: "own"}; var x = "outer"; with (o) { out = eval("x") } }
		  f()
		  checkEval(out, "own");
});

testCase(1, function () {
var out = ""
		  function f() { var o = {}; var x = "outer"; with (o) { out = eval("x") } }
		  f()
		  checkEval(out, "outer");
});

testCase(2, function () {
var out = ""
		  function f() { with ({}) { out = eval("typeof x") } }
		  f()
		  checkEval(out, "undefined");
});

testCase(3, function () {
function f() { with ({}) { eval("var q = 5") } return q }
		  checkEval(String(f()), "5");
});

testCase(4, function () {
var o = {x: 1}
		  function f() { var x = 9; with (o) { eval("x = 5") } return x }
		  checkEval([f(), o.x].join(","), "9,5");
});

testCase(5, function () {
var out = ""
		  function f() { with ({}) { out = eval("typeof this") } }
		  f()
		  checkEval(out, "object");
});

testCase(6, function () {
var out = ""
		  var obj = {m: function () { with ({}) { out = eval("this.tag") } }, tag: "t"}
		  obj.m()
		  checkEval(out, "t");
});

testCase(7, function () {
var o = {eval: function (s) { return "own:" + s + ":" + (this === o) }}
		  var out
		  with (o) { out = eval("1+1") }
		  checkEval(out, "own:1+1:true");
});

;__ce.end(undefined);
