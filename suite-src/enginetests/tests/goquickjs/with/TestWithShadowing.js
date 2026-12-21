/*---
description: go-quickjs TestWithShadowing
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {value: "obj"}; with (o) { var value = "set" }
		  checkEval([o.value, value].join(","), "set,");
});

testCase(1, function () {
var o = {value: "obj"};
		  with (o) { var f = function () { var value = "set"; return value } }
		  checkEval([f(), o.value].join(","), "set,obj");
});

testCase(2, function () {
var o = {x: "obj"}; var r;
		  with (o) { let x = "let"; r = x } checkEval([r, o.x].join(","), "let,obj");
});

testCase(3, function () {
var o = {x: "obj"}; var f;
		  with (o) { f = function (x) { return x } } checkEval(f("param"), "param");
});

testCase(4, function () {
var r; with ({x: "outer"}) { let x = "let"; with ({y: 1}) { r = x } } checkEval(r, "let");
});

testCase(5, function () {
var r; with ({x: "outer"}) { let x = "let"; with ({x: "inner"}) { r = x } } checkEval(r, "inner");
});

testCase(6, function () {
var o = {f: 1}; var g = function f() { return typeof f };
		  with (o) { var r = g() } checkEval(r, "function");
});

;__ce.end(undefined);
