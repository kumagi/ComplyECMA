/*---
description: njs unit::Fibonacci_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(typeof function(){}, "function");
});

testCase(1, function () {
checkEval(typeof Object, "function");
});

testCase(2, function () {
checkEval(typeof /./i, "object");
});

testCase(3, function () {
checkEval(typeof Date.prototype, "object");
});

testCase(4, function () {
checkEval(typeof a, "undefined");
});

testCase(5, function () {
checkEval(evalText("typeof a; var a"), "undefined");
});

testCase(6, function () {
typeof a; var a; checkEval(a, "undefined");
});

testCase(7, function () {
var a = 5; checkEval(typeof a, "number");
});

testCase(8, function () {
function f() { return typeof a } ; checkEval(f(), "undefined");
});

testCase(9, function () {
checkThrows("ReferenceError", function () {
typeof a; a
});
});

;__ce.end(undefined);
