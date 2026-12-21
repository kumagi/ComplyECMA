/*---
description: go-quickjs TestArrayLengthCoercionOrder
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("try { Object.defineProperty([], \"length\", {value: -1}) }\n\t\t  catch (e) { e.constructor.name }"), "RangeError");
});

testCase(1, function () {
checkEval((0, eval)("try { [].length = -1 } catch (e) { e.constructor.name }"), "RangeError");
});

testCase(2, function () {
var log = []
		  var length = {valueOf: function () { log.push("valueOf"); return 0 }}
		  Object.defineProperty([1], "length", {value: length})
		  checkEval(log.join(","), "valueOf,valueOf");
});

testCase(3, function () {
var a = [1, 2]
		  var calls = 0
		  var length = {valueOf: function () {
		    if (++calls !== 1) Object.defineProperty(a, "length", {writable: false})
		    return a.length
		  }}
		  var caught = ""
		  try { Object.defineProperty(a, "length", {value: length, writable: true}) }
		  catch (e) { caught = e.constructor.name }
		  checkEval(caught + "," + calls, "TypeError,2");
});

testCase(4, function () {
var a = [1, 2, 3]
		  var hints = []
		  var length = {}
		  length[Symbol.toPrimitive] = function (hint) {
		    hints.push(hint)
		    Object.defineProperty(a, "length", {writable: false})
		    return 0
		  }
		  checkEval(String(Reflect.set(a, "length", length)) + "," + hints.join(",") + "," + a.length, "false,number,number,3");
});

testCase(5, function () {
var a = [1]
		  Object.defineProperty(a, "length", {writable: false});
		  checkEval([String(Reflect.defineProperty(a, "length", {writable: true})),
		   String(Reflect.defineProperty(a, "length", {value: 0})),
		   String(Reflect.defineProperty(a, "length", {value: 1})),
		   String(Reflect.defineProperty(a, "length", {}))].join(","), "false,false,true,true");
});

testCase(6, function () {
var a = Object.freeze([1])
		  checkEval(String(Reflect.set(a, "length", 0)) + "," + String(Reflect.set(a, "0", 9)), "false,false");
});

testCase(7, function () {
var s = Object(" ")
		  checkEval(String(Reflect.set(s, "length", 5)) + "," + String(Reflect.set(s, "0", "x")), "false,false");
});

testCase(8, function () {
var o = Object.preventExtensions({})
		  checkEval(String(Reflect.set(o, "x", 1)), "false");
});

;__ce.end(undefined);
