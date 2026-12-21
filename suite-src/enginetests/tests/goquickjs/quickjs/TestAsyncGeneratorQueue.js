/*---
description: go-quickjs TestAsyncGeneratorQueue
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(5, function () {
var p = Object.getPrototypeOf(Object.getPrototypeOf((async function* () {})()))
		  checkEval(String(p.hasOwnProperty("constructor")) + "," +
		  String(p.constructor === Object.getPrototypeOf(async function* () {})), "true,true");
});

testCase(6, function () {
var p = Object.getPrototypeOf(Object.getPrototypeOf((function* () {})()))
		  checkEval(String(p.hasOwnProperty("constructor")) + "," +
		  String(p.constructor === Object.getPrototypeOf(function* () {})), "true,true");
});

testCase(7, function () {
var d = Object.getOwnPropertyDescriptor(
		    Object.getPrototypeOf(Object.getPrototypeOf((function* () {})())), "constructor");
		  checkEval([d.writable, d.enumerable, d.configurable].join(","), "false,false,true");
});

;__ce.end(undefined);
