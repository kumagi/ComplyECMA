/*---
description: njs unit::Multiple_return_from_try_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(1 instanceof Number, "false");
});

testCase(1, function () {
checkEval('' instanceof String, "false");
});

testCase(2, function () {
checkEval(({}) instanceof Object, "true");
});

testCase(3, function () {
checkThrows("TypeError", function () {
[] instanceof []
});
});

testCase(4, function () {
checkEval([] instanceof Array, "true");
});

testCase(5, function () {
checkEval([] instanceof Object, "true");
});

testCase(6, function () {
checkEval(/./ instanceof RegExp, "true");
});

testCase(7, function () {
checkEval(/./ instanceof Object, "true");
});

testCase(8, function () {
Object.defineProperty(Function.prototype, "prototype", {get: ()=>Array.prototype});checkEval([] instanceof Function.prototype, "true");
});

testCase(10, function () {
var o = {};Object.defineProperty(o, 'foo', { get: function() {return () => 1} });checkEval(o.foo(), "1");
});

;__ce.end(undefined);
