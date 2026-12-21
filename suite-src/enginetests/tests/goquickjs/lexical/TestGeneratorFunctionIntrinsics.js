/*---
description: go-quickjs TestGeneratorFunctionIntrinsics
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function* g() {} checkEval(Object.prototype.toString.call(g), "[object GeneratorFunction]");
});

testCase(1, function () {
async function a() {} checkEval(Object.prototype.toString.call(a), "[object AsyncFunction]");
});

testCase(2, function () {
async function* g() {} checkEval(Object.prototype.toString.call(g), "[object AsyncGeneratorFunction]");
});

testCase(3, function () {
function* g() {} checkEval(Object.prototype.toString.call(g()), "[object Generator]");
});

testCase(4, function () {
function* g() {} checkEval(String(Object.getPrototypeOf(g) === Function.prototype), "false");
});

testCase(5, function () {
function* g() {} checkEval(Object.getPrototypeOf(g).constructor.name, "GeneratorFunction");
});

testCase(6, function () {
async function a() {} checkEval(Object.getPrototypeOf(a).constructor.name, "AsyncFunction");
});

testCase(7, function () {
async function* g() {} checkEval(Object.getPrototypeOf(g).constructor.name, "AsyncGeneratorFunction");
});

testCase(8, function () {
function* g() {}
		  checkEval(String(Object.getPrototypeOf(g.prototype) === Object.getPrototypeOf(g).prototype), "true");
});

testCase(9, function () {
function* g() {} checkEval(typeof g.prototype.next, "function");
});

testCase(10, function () {
function* g() {} checkEval(String(Object.getOwnPropertyDescriptor(g.prototype, "constructor")), "undefined");
});

testCase(11, function () {
function* g() { yield 1; } var it = g(); it.next(); it.next();
		  checkEval(JSON.stringify(it.next()), "{\"done\":true}");
});

testCase(12, function () {
function* g() { yield 1; } var it = g(); it.next(); it.next();
		  checkEval(String(it.next().value), "undefined");
});

testCase(13, function () {
function* g() { return 5; } var it = g(); checkEval(JSON.stringify(it.next()), "{\"value\":5,\"done\":true}");
});

;__ce.end(undefined);
