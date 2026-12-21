/*---
description: go-quickjs TestObjectToStringTag
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("var o = {}\n\t\t  Object.defineProperty(o, Symbol.toStringTag,\n\t\t    {get: function () { throw new RangeError() }})\n\t\t  try { Object.prototype.toString.call(o) } catch (e) { e.constructor.name }"), "RangeError");
});

testCase(1, function () {
checkEval(Object.prototype.toString.call({[Symbol.toStringTag]: "Foo"}), "[object Foo]");
});

testCase(2, function () {
checkEval(Object.prototype.toString.call({[Symbol.toStringTag]: 1}), "[object Object]");
});

testCase(3, function () {
checkEval(Object.prototype.toString.call(Object.assign([], {[Symbol.toStringTag]: null})), "[object Array]");
});

testCase(4, function () {
checkEval(Array.prototype.toString.call(true), "[object Boolean]");
});

testCase(5, function () {
checkEval(Array.prototype.toString.call({length: 0, join: 1}), "[object Object]");
});

testCase(6, function () {
checkEval(Array.prototype.toString.call({length: 0, join: 1, [Symbol.toStringTag]: "Foo"}), "[object Foo]");
});

testCase(7, function () {
var a = [1, 2]; a.join = 1; checkEval(a.toString(), "[object Array]");
});

testCase(8, function () {
var a = [1, 2]; a.join = function () { return "!" }; checkEval(a.toString(), "!");
});

;__ce.end(undefined);
