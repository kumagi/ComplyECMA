/*---
description: go-quickjs TestDuplicateProtoInPattern
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("try { eval(\"({__proto__: 1, __proto__: 2})\") } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(1, function () {
var value = Object.defineProperty({}, "__proto__", {value: 123})
		  var x, y
		  var r = ({__proto__: x, __proto__: y} = value)
		  checkEval(x + "," + y + "," + (r === value), "123,123,true");
});

testCase(2, function () {
var o = {__proto__: null}; checkEval(String(Object.getPrototypeOf(o)), "null");
});

testCase(3, function () {
var p = {}; var o = {__proto__: p}; checkEval(String(Object.getPrototypeOf(o) === p), "true");
});

testCase(4, function () {
var k = "__proto__"
		  var o = {[k]: 1, [k]: 2}
		  checkEval(o.__proto__ + "," + String(Object.getPrototypeOf(o) === Object.prototype), "2,true");
});

;__ce.end(undefined);
