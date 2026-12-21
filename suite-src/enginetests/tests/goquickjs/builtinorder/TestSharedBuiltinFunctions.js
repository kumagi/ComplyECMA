/*---
description: go-quickjs TestSharedBuiltinFunctions
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function () { return arguments[Symbol.iterator] === Array.prototype.values })(), "true");
});

testCase(1, function () {
checkEval((function (a) { "use strict"
		   return arguments[Symbol.iterator] === Array.prototype.values })(1), "true");
});

testCase(2, function () {
checkEval(String(Int8Array.prototype.toString === Array.prototype.toString), "true");
});

testCase(3, function () {
checkEval(String(Array.prototype[Symbol.iterator] === Array.prototype.values), "true");
});

testCase(4, function () {
checkEval(String(Int8Array.prototype.toLocaleString === Array.prototype.toLocaleString), "false");
});

testCase(5, function () {
checkEval((function () { return [...arguments].join(",") })(1, 2), "1,2");
});

testCase(6, function () {
checkEval(String(new Int8Array([1, 2]).toString()), "1,2");
});

;__ce.end(undefined);
