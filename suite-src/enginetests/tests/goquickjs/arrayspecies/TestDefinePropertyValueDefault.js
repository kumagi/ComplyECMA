/*---
description: go-quickjs TestDefinePropertyValueDefault
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {}; Object.defineProperty(o, "p", {writable: true});
		  checkEval([o.hasOwnProperty("p"), typeof o.p].join(","), "true,undefined");
});

testCase(1, function () {
var o = {}; Object.defineProperty(o, "p", {});
		  checkEval([o.hasOwnProperty("p"), typeof o.p].join(","), "true,undefined");
});

testCase(2, function () {
var o = {}; Object.defineProperty(o, "p", {enumerable: true});
		  checkEval(String(o.p), "undefined");
});

testCase(3, function () {
var o = {}; Object.defineProperty(o, "p", {value: 1, configurable: true});
		  Object.defineProperty(o, "p", {writable: true}); checkEval(String(o.p), "1");
});

testCase(4, function () {
var o = {}; Object.defineProperty(o, "p", {writable: false, configurable: true});
		  Object.defineProperty(o, "p", {writable: true});
		  var d = Object.getOwnPropertyDescriptor(o, "p");
		  checkEval([String(d.value), d.writable, d.enumerable, d.configurable].join(","), "undefined,true,false,true");
});

testCase(5, function () {
var o = Object.create(null, {p: {}}); checkEval(String(o.p), "undefined");
});

;__ce.end(undefined);
