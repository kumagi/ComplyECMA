/*---
description: go-quickjs TestGeneratorInstancePrototype
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var f = function* () {}; f.prototype.x = 1; checkEval(String(f().x), "1");
});

testCase(1, function () {
var f = function* () {}; checkEval(String(Object.getPrototypeOf(f()) === f.prototype), "true");
});

testCase(2, function () {
var f = async function* () {};
		  checkEval(String(Object.getPrototypeOf(f()) === f.prototype), "true");
});

testCase(3, function () {
var f = function* () {};
		  var shared = Object.getPrototypeOf(Object.getPrototypeOf(f()));
		  checkEval(shared[Symbol.toStringTag], "Generator");
});

testCase(4, function () {
var f = async function* () {};
		  var shared = Object.getPrototypeOf(Object.getPrototypeOf(f()));
		  checkEval(shared[Symbol.toStringTag], "AsyncGenerator");
});

testCase(5, function () {
function* g() { yield 1 } checkEval([...g()].join(","), "1");
});

testCase(6, function () {
checkEval(Object.prototype.toString.call((function* () {})()), "[object Generator]");
});

;__ce.end(undefined);
