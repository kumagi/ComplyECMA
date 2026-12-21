/*---
description: go-quickjs TestFunctionPrototypeWrites
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function f() {}; f.prototype = 42; checkEval(f.prototype, "42");
});

testCase(1, function () {
function f() {}; f.prototype = 42
		  checkEval(Object.getOwnPropertyDescriptor(f, "prototype").enumerable, "false");
});

testCase(3, function () {
function f() {}; f.prototype = 42; checkEval(Object.keys(f).length, "0");
});

testCase(4, function () {
function f() {}; checkEval(delete f.prototype, "false");
});

testCase(5, function () {
function f() {}; delete f.prototype; checkEval(typeof f.prototype, "object");
});

testCase(6, function () {
checkEval((0, eval)("\"use strict\"\n\t\t  function f() {}\n\t\t  try { delete f.prototype; \"no throw\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(7, function () {
function f() {}; Object.defineProperty(f, "prototype", {value: 9}); checkEval(f.prototype, "9");
});

testCase(8, function () {
checkEval((0, eval)("function f() {}\n\t\t  try {\n\t\t    Object.defineProperty(f, \"prototype\", {configurable: true})\n\t\t    \"no throw\"\n\t\t  } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(9, function () {
function f() {}
		  Object.defineProperty(f, "prototype", {writable: false})
		  f.prototype = 1
		  checkEval(typeof f.prototype, "object");
});

testCase(10, function () {
function f() {}; Object.freeze(f); checkEval(Object.isFrozen(f), "true");
});

testCase(11, function () {
function f() {}; Object.freeze(f)
		  checkEval(Object.getOwnPropertyDescriptor(f, "prototype").writable, "false");
});

testCase(12, function () {
function f() {}; Object.seal(f); checkEval(typeof f.prototype, "object");
});

testCase(13, function () {
function f() {}; Object.preventExtensions(f); checkEval(typeof f.prototype, "object");
});

testCase(15, function () {
function f() {}
		  var o = Object.create(f)
		  o.prototype = 5;
		  checkEval([o.hasOwnProperty("prototype"), typeof f.prototype].join(), "true,object");
});

testCase(16, function () {
function f() {}; Reflect.set(f, "prototype", 3); checkEval(f.prototype, "3");
});

testCase(17, function () {
function f() {}; checkEval(Reflect.deleteProperty(f, "prototype"), "false");
});

testCase(18, function () {
function f() {}; checkEval(Reflect.has(f, "prototype"), "true");
});

testCase(19, function () {
function f() {}
		  checkEval(Reflect.getOwnPropertyDescriptor(f, "prototype").value === f.prototype, "true");
});

;__ce.end(undefined);
