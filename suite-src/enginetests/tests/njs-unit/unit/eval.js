/*---
description: njs unit::eval
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(eval.name, "eval");
});

testCase(1, function () {
checkEval(eval.length, "1");
});

testCase(2, function () {
checkEval(eval.prototype, "undefined");
});

testCase(3, function () {
checkEval(eval.__proto__ === Function.prototype, "true");
});

testCase(4, function () {
checkEval(eval.constructor === Function, "true");
});

testCase(6, function () {
checkThrows("ReferenceError", function () {
delete this.eval; eval
});
});

testCase(7, function () {
var d = Object.getOwnPropertyDescriptor(this, 'eval');checkEval(d.writable && !d.enumerable && d.configurable, "true");
});

;__ce.end(undefined);
