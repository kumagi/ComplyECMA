/*---
description: go-quickjs TestSymbolToPrimitive
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var s = Symbol("a"); checkEval(String(Object(s) == s), "true");
});

testCase(1, function () {
var s = Symbol("a"); checkEval(String(Symbol.prototype[Symbol.toPrimitive].call(s) === s), "true");
});

testCase(2, function () {
var s = Symbol("a")
		  var f = Symbol.prototype[Symbol.toPrimitive]
		  checkEval(String(f.call(s, "string") === s && f.call(s, "number") === s), "true");
});

testCase(3, function () {
var f = Symbol.prototype[Symbol.toPrimitive]
		  checkEval(f.name + "," + f.length, "[Symbol.toPrimitive],1");
});

testCase(4, function () {
var d = Object.getOwnPropertyDescriptor(Symbol.prototype, Symbol.toPrimitive);
		  checkEval([d.writable, d.enumerable, d.configurable].join(","), "false,false,true");
});

testCase(5, function () {
checkEval((0, eval)("var f = Symbol.prototype[Symbol.toPrimitive]\n\t\t  try { f.call(1) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(6, function () {
checkEval((0, eval)("var s = Symbol(\"a\"); try { Object(s) + \"\" } catch (e) { e.constructor.name }"), "TypeError");
});

;__ce.end(undefined);
