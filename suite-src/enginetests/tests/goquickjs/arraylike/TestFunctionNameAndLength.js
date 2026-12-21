/*---
description: go-quickjs TestFunctionNameAndLength
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var f = function foo(a, b) {}; checkEval(f.name + "," + f.length, "foo,2");
});

testCase(1, function () {
checkEval(JSON.stringify(Object.getOwnPropertyDescriptor(function foo() {}, "name")), "{\"value\":\"foo\",\"writable\":false,\"enumerable\":false,\"configurable\":true}");
});

testCase(3, function () {
var f = function foo() {}; f.name = "no"; checkEval(f.name, "foo");
});

testCase(4, function () {
var f = function foo() {}; Object.defineProperty(f, "name", {value: "z"}); checkEval(f.name, "z");
});

testCase(5, function () {
var f = function foo() {}; delete f.name;
		  checkEval(String(Object.getOwnPropertyDescriptor(f, "name")), "undefined");
});

testCase(6, function () {
var f = function foo() {}; delete f.name; checkEval(f.name, "");
});

testCase(7, function () {
var f = function foo(a, b) {}; delete f.length; checkEval(String(f.length), "0");
});

testCase(8, function () {
checkEval(Array.prototype.map.name + "," + Array.prototype.map.length, "map,1");
});

testCase(9, function () {
checkThrows("TypeError", function () {
"use strict"; var f = function foo() {}; f.name = "x";
});
});

;__ce.end(undefined);
