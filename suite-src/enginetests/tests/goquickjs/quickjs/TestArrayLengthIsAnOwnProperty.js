/*---
description: go-quickjs TestArrayLengthIsAnOwnProperty
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Object.getOwnPropertyNames([1, 2]).join(","), "0,1,length");
});

testCase(1, function () {
var a = [1]; a.x = 1; checkEval(Object.getOwnPropertyNames(a).join(","), "0,length,x");
});

testCase(2, function () {
checkEval(Reflect.ownKeys([1]).join(","), "0,length");
});

testCase(3, function () {
checkEval(Object.keys([1, 2]).join(","), "0,1");
});

testCase(4, function () {
var s = ""; for (var k in [1, 2]) s += k; checkEval(s, "01");
});

testCase(5, function () {
checkEval(JSON.stringify(Object.getOwnPropertyDescriptor([1, 2], "length")), "{\"value\":2,\"writable\":true,\"enumerable\":false,\"configurable\":false}");
});

testCase(6, function () {
checkEval(JSON.stringify(Object.getOwnPropertyDescriptor(Object.freeze([]), "length")), "{\"value\":0,\"writable\":false,\"enumerable\":false,\"configurable\":false}");
});

testCase(7, function () {
checkEval((0, eval)("\"use strict\"; var a = Object.freeze([]);\n\t\t  try { a.length = 5 } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(8, function () {
checkEval((0, eval)("var a = Object.freeze([]); try { a.push() } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(9, function () {
checkEval((0, eval)("var a = Object.freeze([]); try { a.pop() } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(10, function () {
checkEval((0, eval)("var a = []; Object.defineProperty(a, \"length\", {writable: false});\n\t\t  try { a.push(1) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(11, function () {
checkEval((0, eval)("try { Array.prototype.push.call(\"str\", 1) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(12, function () {
var f = Object.freeze(function g() {});
		  checkEval(JSON.stringify(Object.getOwnPropertyDescriptor(f, "name")), "{\"value\":\"g\",\"writable\":false,\"enumerable\":false,\"configurable\":false}");
});

;__ce.end(undefined);
