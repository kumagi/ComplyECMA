/*---
description: go-quickjs TestDefinePropertyValidation
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
var o = {}; Object.defineProperty(o, "a", {value: 1});
			 Object.defineProperty(o, "a", {value: 2})
});
});

testCase(1, function () {
checkThrows("TypeError", function () {
var o = {}; Object.defineProperty(o, "a", {value: 1});
			 Object.defineProperty(o, "a", {get() {}})
});
});

testCase(2, function () {
checkThrows("TypeError", function () {
var o = {}; Object.defineProperty(o, "a", {value: 1});
			 Object.defineProperty(o, "a", {configurable: true})
});
});

testCase(3, function () {
checkThrows("TypeError", function () {
var o = {}; Object.defineProperty(o, "a", {value: 1, writable: false});
			 Object.defineProperty(o, "a", {writable: true})
});
});

testCase(4, function () {
checkThrows("TypeError", function () {
Object.defineProperty(Object.preventExtensions({}), "a", {value: 1})
});
});

testCase(5, function () {
checkThrows("TypeError", function () {
Object.defineProperty({}, "a", 1)
});
});

testCase(6, function () {
checkThrows("TypeError", function () {
Object.defineProperty({}, "a", {get: 1})
});
});

testCase(7, function () {
checkThrows("TypeError", function () {
Object.defineProperty({}, "a", {value: 1, get() {}})
});
});

testCase(8, function () {
checkThrows("RangeError", function () {
Object.defineProperty([], "length", {value: -1})
});
});

testCase(9, function () {
checkThrows("RangeError", function () {
Object.defineProperty([], "length", {value: 1.5})
});
});

testCase(10, function () {
checkThrows("TypeError", function () {
var a = {}, b = Object.create(a); Object.setPrototypeOf(a, b)
});
});

testCase(11, function () {
checkThrows("TypeError", function () {
var a = {}; Object.setPrototypeOf(a, a)
});
});

testCase(12, function () {
checkThrows("TypeError", function () {
var a = {}, b = Object.create(a); a.__proto__ = b
});
});

testCase(13, function () {
var o = {}; Object.defineProperty(o, "a", {value: 1});
		  Object.defineProperty(o, "a", {value: 1}); checkEval(String(o.a), "1");
});

testCase(14, function () {
var o = {}; Object.defineProperty(o, "a", {value: 1, writable: true});
		  Object.defineProperty(o, "a", {value: 2}); checkEval(String(o.a), "2");
});

testCase(15, function () {
var o = {}; Object.defineProperty(o, "a", {value: 1, writable: true});
		  Object.defineProperty(o, "a", {writable: false});
		  checkEval(String(Object.getOwnPropertyDescriptor(o, "a").writable), "false");
});

testCase(16, function () {
var o = {}; Object.defineProperty(o, "a", {value: 1});
		  checkEval(JSON.stringify(Object.getOwnPropertyDescriptor(o, "a")), "{\"value\":1,\"writable\":false,\"enumerable\":false,\"configurable\":false}");
});

testCase(17, function () {
var a = [1, 2, 3]; Object.defineProperty(a, "length", {value: 1}); checkEval(a.join(","), "1");
});

testCase(18, function () {
var a = []; Object.defineProperty(a, "2",
		    {value: 9, enumerable: true, writable: true, configurable: true});
		  checkEval(String(a.length), "3");
});

testCase(19, function () {
var a = {}, b = {}; Object.setPrototypeOf(a, b);
		  checkEval(String(Object.getPrototypeOf(a) === b), "true");
});

testCase(20, function () {
var a = {}; Object.setPrototypeOf(a, null); checkEval(String(Object.getPrototypeOf(a)), "null");
});

;__ce.end(undefined);
