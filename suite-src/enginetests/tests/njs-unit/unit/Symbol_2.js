/*---
description: njs unit::Symbol_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Symbol.prototype[Symbol.toPrimitive].name, "[Symbol.toPrimitive]");
});

testCase(1, function () {
checkThrows("TypeError", function () {
Symbol.prototype[Symbol.toPrimitive].call(undefined)
});
});

testCase(2, function () {
checkThrows("TypeError", function () {
Symbol.prototype[Symbol.toPrimitive].call(null)
});
});

testCase(3, function () {
checkThrows("TypeError", function () {
Symbol.prototype[Symbol.toPrimitive].call(86)
});
});

testCase(4, function () {
checkThrows("TypeError", function () {
Symbol.prototype[Symbol.toPrimitive].call('')
});
});

testCase(5, function () {
checkThrows("TypeError", function () {
Symbol.prototype[Symbol.toPrimitive].call(true)
});
});

testCase(6, function () {
checkThrows("TypeError", function () {
Symbol.prototype[Symbol.toPrimitive].call({})
});
});

testCase(7, function () {
checkEval(Object(Symbol.toPrimitive)[Symbol.toPrimitive]() === Symbol.toPrimitive, "true");
});

testCase(8, function () {
checkEval(Symbol.toPrimitive[Symbol.toPrimitive]() === Symbol.toPrimitive, "true");
});

testCase(9, function () {
checkThrows("TypeError", function () {
new Symbol()
});
});

testCase(10, function () {
checkEval(typeof Symbol(), "symbol");
});

testCase(11, function () {
checkEval(typeof Symbol('desc'), "symbol");
});

testCase(12, function () {
checkEval(Symbol() === Symbol(), "false");
});

testCase(13, function () {
checkEval(Symbol('desc') === Symbol('desc'), "false");
});

testCase(14, function () {
checkEval(Symbol() == Symbol(), "false");
});

;__ce.end(undefined);
