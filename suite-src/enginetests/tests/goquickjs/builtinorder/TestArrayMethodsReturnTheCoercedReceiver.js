/*---
description: go-quickjs TestArrayMethodsReturnTheCoercedReceiver
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String(Array.prototype.reverse.call(true) instanceof Boolean), "true");
});

testCase(1, function () {
checkEval(String(Array.prototype.sort.call(true) instanceof Boolean), "true");
});

testCase(2, function () {
checkEval(String(Array.prototype.fill.call(1) instanceof Number), "true");
});

testCase(3, function () {
var a = [2, 1]; checkEval(String(a.sort() === a), "true");
});

testCase(4, function () {
var a = [1, 2]; checkEval(String(a.reverse() === a), "true");
});

testCase(5, function () {
var o = {length: 2, 0: 1, 1: 2}
		  checkEval(String(Array.prototype.reverse.call(o) === o) + "," + o[0], "true,2");
});

;__ce.end(undefined);
