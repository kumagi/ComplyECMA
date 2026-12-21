/*---
description: go-quickjs TestUnshiftWithNoArguments
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {length: Math.pow(2, 53) - 1}
		  Array.prototype.unshift.call(o)
		  checkEval(String(o.length), "9007199254740991");
});

testCase(1, function () {
var o = {length: Infinity}
		  Array.prototype.unshift.call(o)
		  checkEval(String(o.length), "9007199254740991");
});

testCase(2, function () {
var a = [1, 2]; a.unshift(); checkEval(a.join(",") + "," + a.length, "1,2,2");
});

testCase(3, function () {
var a = [1, 2]; a.unshift(0); checkEval(a.join(","), "0,1,2");
});

;__ce.end(undefined);
