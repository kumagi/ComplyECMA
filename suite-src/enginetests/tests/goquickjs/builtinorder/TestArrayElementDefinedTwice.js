/*---
description: go-quickjs TestArrayElementDefinedTwice
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = new Array(0)
		  Object.defineProperty(a, 0, {value: 0, writable: false, configurable: true})
		  Object.defineProperty(a, 0, {value: 1, writable: true, enumerable: true})
		  delete a[0];
		  checkEval([Object.prototype.hasOwnProperty.call(a, 0), a.length].join(","), "false,1");
});

testCase(1, function () {
var a = new Array(0)
		  Object.defineProperty(a, 0, {value: 0, writable: false, configurable: true})
		  Object.defineProperty(a, 0, {value: 1, writable: true, enumerable: true});
		  checkEval([a[0], a.length, JSON.stringify(Object.getOwnPropertyDescriptor(a, 0))].join(" "), "1 1 {\"value\":1,\"writable\":true,\"enumerable\":true,\"configurable\":true}");
});

testCase(2, function () {
var a = new Array(0)
		  Object.defineProperty(a, 0, {get: function () { return 7 }, configurable: true})
		  Object.defineProperty(a, 0, {value: 1, writable: true, enumerable: true})
		  delete a[0];
		  checkEval([String(a[0]), Object.prototype.hasOwnProperty.call(a, 0)].join(","), "undefined,false");
});

testCase(3, function () {
var a = [1, 2, 3]
		  Object.defineProperty(a, 1, {value: 9, writable: false, enumerable: true})
		  a[1] = 5
		  checkEval(a.join(",") + " " + a.length, "1,9,3 3");
});

testCase(4, function () {
var a = []; a[3] = 1
		  Object.defineProperty(a, 5, {value: 2, configurable: true, writable: true, enumerable: true})
		  a[7] = 3;
		  checkEval([a.length, a[3], a[5], a[7], Object.keys(a).join("/")].join(","), "8,1,2,3,3/5/7");
});

testCase(5, function () {
var a = [1]
		  a.constructor = {}
		  a.constructor[Symbol.species] = function () {
		    var q = new Array(0)
		    Object.defineProperty(q, 0, {value: 0, writable: false, configurable: true})
		    return q
		  }
		  var r = a.slice(0)
		  checkEval(JSON.stringify(Object.getOwnPropertyDescriptor(r, 0)), "{\"value\":1,\"writable\":true,\"enumerable\":true,\"configurable\":true}");
});

;__ce.end(undefined);
