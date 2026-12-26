/*---
description: njs unit::Symbol
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(typeof Symbol, "function");
});

testCase(1, function () {
checkEval(this.Symbol === Symbol, "true");
});

testCase(2, function () {
checkEval(Symbol.name, "Symbol");
});

testCase(3, function () {
checkEval(Object.getOwnPropertyDescriptor(Symbol, 'name').configurable, "true");
});

testCase(4, function () {
checkEval(Symbol.length, "0");
});

testCase(5, function () {
checkEval(Object.getOwnPropertyDescriptor(Symbol, 'length').configurable, "true");
});

testCase(6, function () {
checkEval(typeof Symbol.for, "function");
});

testCase(7, function () {
checkEval(Symbol.for.length, "1");
});

testCase(8, function () {
checkEval(typeof Symbol.keyFor, "function");
});

testCase(9, function () {
checkEval(Symbol.keyFor.length, "1");
});

testCase(10, function () {
checkEval(Symbol.prototype.constructor === Symbol, "true");
});

testCase(11, function () {
checkEval(Symbol.prototype.__proto__ === Object.prototype, "true");
});

testCase(12, function () {
checkEval(Object.prototype.toString.call(Symbol.prototype), "[object Symbol]");
});

testCase(13, function () {
checkThrows("TypeError", function () {
Symbol.prototype.toString()
});
});

testCase(14, function () {
checkEval(Symbol.prototype[Symbol.toPrimitive].length, "1");
});

;__ce.end(undefined);
