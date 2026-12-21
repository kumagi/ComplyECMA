/*---
description: go-quickjs TestWrapperConstructors
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(typeof Boolean(true), "boolean");
});

testCase(1, function () {
checkEval(typeof new Boolean(true), "object");
});

testCase(2, function () {
checkEval(typeof Number(5), "number");
});

testCase(3, function () {
checkEval(typeof new Number(5), "object");
});

testCase(4, function () {
checkEval(typeof String("x"), "string");
});

testCase(5, function () {
checkEval(typeof new String("x"), "object");
});

testCase(6, function () {
checkEval(new Boolean(true) + true, "2");
});

testCase(7, function () {
checkEval(new Number(5) + 1, "6");
});

testCase(8, function () {
checkEval(new String("ab").length, "2");
});

testCase(9, function () {
checkEval(new String("ab")[0], "a");
});

testCase(10, function () {
checkEval(new Boolean(false) ? "truthy" : "falsy", "truthy");
});

testCase(11, function () {
checkEval(Object.prototype.toString.call(new Boolean(true)), "[object Boolean]");
});

testCase(12, function () {
checkEval(Object.prototype.toString.call(new Number(1)), "[object Number]");
});

testCase(13, function () {
checkEval(Object.prototype.toString.call(new String("a")), "[object String]");
});

testCase(14, function () {
checkEval((0, eval)("try { new Symbol(); \"no\" } catch (e) { e.name }"), "TypeError");
});

;__ce.end(undefined);
