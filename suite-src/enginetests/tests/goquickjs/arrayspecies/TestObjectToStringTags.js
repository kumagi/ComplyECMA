/*---
description: go-quickjs TestObjectToStringTags
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Object.prototype.toString.call(new Proxy([], {})), "[object Array]");
});

testCase(1, function () {
checkEval(Object.prototype.toString.call(new Proxy(function () {}, {})), "[object Function]");
});

testCase(2, function () {
checkEval(Object.prototype.toString.call(Math), "[object Math]");
});

testCase(3, function () {
checkEval(Object.prototype.toString.call(JSON), "[object JSON]");
});

testCase(4, function () {
checkEval(Object.prototype.toString.call(null), "[object Null]");
});

testCase(5, function () {
checkEval(Object.prototype.toString.call(undefined), "[object Undefined]");
});

testCase(6, function () {
checkEval(Object.prototype.toString.call(1), "[object Number]");
});

testCase(7, function () {
checkEval(Object.prototype.toString.call("s"), "[object String]");
});

testCase(8, function () {
checkEval(Object.prototype.toString.call([]), "[object Array]");
});

testCase(9, function () {
checkEval(Object.prototype.toString.call(new Error()), "[object Error]");
});

testCase(10, function () {
checkEval(Object.prototype.toString.call(new Date()), "[object Date]");
});

testCase(11, function () {
checkEval(Object.prototype.toString.call(/a/), "[object RegExp]");
});

testCase(12, function () {
checkEval((function () { return Object.prototype.toString.call(arguments) })(), "[object Arguments]");
});

testCase(13, function () {
var o = {[Symbol.toStringTag]: "X"}; checkEval(Object.prototype.toString.call(o), "[object X]");
});

testCase(14, function () {
var o = {[Symbol.toStringTag]: 1}; checkEval(Object.prototype.toString.call(o), "[object Object]");
});

testCase(15, function () {
var a = []; a[Symbol.toStringTag] = "X"; checkEval(Object.prototype.toString.call(a), "[object X]");
});

;__ce.end(undefined);
