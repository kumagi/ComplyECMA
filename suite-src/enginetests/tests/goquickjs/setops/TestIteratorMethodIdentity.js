/*---
description: go-quickjs TestIteratorMethodIdentity
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String(Map.prototype[Symbol.iterator] === Map.prototype.entries), "true");
});

testCase(1, function () {
checkEval(String(Set.prototype[Symbol.iterator] === Set.prototype.values), "true");
});

testCase(2, function () {
checkEval(String(Set.prototype.keys === Set.prototype.values), "true");
});

testCase(3, function () {
checkEval(String(Array.prototype[Symbol.iterator] === Array.prototype.values), "true");
});

testCase(4, function () {
checkEval([...new Set([1, 2]).keys()].join(), "1,2");
});

testCase(5, function () {
checkEval([...new Map([[1, 2]])].map(e => e.join(":")).join(), "1:2");
});

testCase(6, function () {
checkEval(Set.prototype[Symbol.iterator].name, "values");
});

testCase(7, function () {
checkEval(Object.prototype.toString.call(RangeError.prototype), "[object Object]");
});

testCase(8, function () {
checkEval(Object.prototype.toString.call(Error.prototype), "[object Object]");
});

testCase(9, function () {
checkEval(Object.prototype.toString.call(new RangeError()), "[object Error]");
});

testCase(10, function () {
checkEval(String(Error.isError(RangeError.prototype)), "false");
});

testCase(11, function () {
var g = async function* () {}()
		  var p = Object.getPrototypeOf(Object.getPrototypeOf(Object.getPrototypeOf(g)))
		  checkEval(typeof p[Symbol.asyncIterator], "function");
});

testCase(12, function () {
var g = async function* () {}()
		  checkEval(String(g[Symbol.asyncIterator]() === g), "true");
});

;__ce.end(undefined);
