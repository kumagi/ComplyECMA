/*---
description: go-quickjs TestTypedArrayWithSortAndDelete
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = new Int8Array([0,1,2])
		  var v = {valueOf: function () { a[0] = 3; return 4 }}
		  checkEval(String(a.with(1, v)) + "|" + a, "3,4,2|3,1,2");
});

testCase(1, function () {
var a = new Int8Array([1,2,3])
		  var order = []
		  var idx = {valueOf: function () { order.push("index"); return 5 }}
		  var val = {valueOf: function () { order.push("value"); return 3 }}
		  try { a.with(idx, val) } catch (e) { order.push(e.constructor.name) }
		  checkEval(order.join(","), "index,value,RangeError");
});

testCase(2, function () {
checkEval(String(new Int8Array([1,2,3]).with(0, 9) instanceof Int8Array), "true");
});

testCase(3, function () {
checkEval((0, eval)("try { new Int8Array([1,2]).sort(null); \"no error\" }\n\t\t  catch (e) { e.constructor.name }"), "TypeError");
});

testCase(4, function () {
checkEval((0, eval)("try { new Int8Array([1,2]).sort(1); \"no error\" }\n\t\t  catch (e) { e.constructor.name }"), "TypeError");
});

testCase(5, function () {
checkEval(String(new Int8Array([2,1]).sort()), "1,2");
});

testCase(6, function () {
checkEval(String(new Int8Array([1,2]).sort(function (a, b) { return b - a })), "2,1");
});

testCase(7, function () {
var a = new Int8Array(2)
		  checkEval(String(Reflect.deleteProperty(a, "0")) + "," + Reflect.deleteProperty(a, "5"), "false,true");
});

testCase(8, function () {
checkEval((0, eval)("var a = new Int8Array(2)\n\t\t  try { (function () { \"use strict\"; delete a[0] })(); \"no error\" }\n\t\t  catch (e) { e.constructor.name }"), "TypeError");
});

testCase(9, function () {
var a = new Int8Array(2)
		  checkEval(String((function () { "use strict"; return delete a[5] })()), "true");
});

;__ce.end(undefined);
