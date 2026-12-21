/*---
description: go-quickjs TestTypedArrayDefineRefusals
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = new Int8Array(2);
		  checkEval([Reflect.defineProperty(a, "0", {value: 1, writable: false}),
		   Reflect.defineProperty(a, "0", {value: 1, enumerable: false}),
		   Reflect.defineProperty(a, "0", {value: 1, configurable: false}),
		   Reflect.defineProperty(a, "0", {get: function () {}})].join(","), "false,false,false,false");
});

testCase(1, function () {
var a = new Int8Array(2);
		  checkEval([Reflect.defineProperty(a, "-1", {value: 1}),
		   Reflect.defineProperty(a, "2", {value: 1}),
		   Reflect.defineProperty(a, "-0", {value: 1}),
		   Reflect.defineProperty(a, "1.5", {value: 1})].join(","), "false,false,false,false");
});

testCase(2, function () {
checkEval((0, eval)("var a = new Int8Array(2)\n\t\t  try { Object.defineProperty(a, \"2\", {value: 1}) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(3, function () {
var b = new ArrayBuffer(8); var a = new Int8Array(b)
		  b.transfer();
		  checkEval(String(Reflect.defineProperty(a, "0", {value: 1})), "false");
});

testCase(4, function () {
var a = new Int8Array(2);
		  checkEval([Reflect.defineProperty(a, "0", {value: 7}), a[0]].join(","), "true,7");
});

testCase(5, function () {
var a = new Int8Array(2);
		  checkEval([Reflect.defineProperty(a, "0", {value: 7, writable: true, enumerable: true,
		     configurable: true}), a[0]].join(","), "true,7");
});

testCase(6, function () {
checkEval((0, eval)("var a = new Int8Array(2)\n\t\t  try { Reflect.defineProperty(a, \"0\", {value: 1n}) } catch (e) { e.constructor.name }"), "TypeError");
});

;__ce.end(undefined);
