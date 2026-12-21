/*---
description: go-quickjs TestSymbolAndErrorShape
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var s = Symbol("a"); checkEval(String(Symbol.prototype.valueOf.call(s) === s), "true");
});

testCase(1, function () {
var s = Symbol("a"); checkEval(String(Object(s).valueOf() === s), "true");
});

testCase(2, function () {
checkEval((0, eval)("try { Symbol.prototype.valueOf.call(1) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(3, function () {
checkEval(Symbol.prototype[Symbol.toStringTag], "Symbol");
});

testCase(4, function () {
checkEval(Object.prototype.toString.call(Object(Symbol("a"))), "[object Symbol]");
});

testCase(5, function () {
checkEval(String(AggregateError.length) + "," + String(Error.length), "2,1");
});

testCase(6, function () {
var order = []
		  var errors = {[Symbol.iterator]() { order.push("errors"); return [][Symbol.iterator]() }}
		  var message = {toString() { order.push("message"); return "" }}
		  var options = {get cause() { order.push("cause"); return 1 }}
		  new AggregateError(errors, message, options)
		  checkEval(order.join(), "message,cause,errors");
});

testCase(7, function () {
var e = new AggregateError([1, 2], "m"); checkEval(e.errors.join() + "|" + e.message, "1,2|m");
});

testCase(8, function () {
function F() {}
		  F.prototype = undefined
		  checkEval(Object.prototype.toString.call(Reflect.construct(ArrayBuffer, [8], F)), "[object ArrayBuffer]");
});

testCase(9, function () {
checkEval((0, eval)("var b = new ArrayBuffer(4); b.transfer()\n\t\t  try { b.slice() } catch (e) { e.constructor.name }"), "TypeError");
});

;__ce.end(undefined);
