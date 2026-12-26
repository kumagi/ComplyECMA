/*---
description: njs unit::short_circuit_RHS_not_evaluated
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = 1; var b = 0; a ??= (b = 2); checkEval(b, "0");
});

testCase(1, function () {
var a = null; var b = 0; a ??= (b = 2); checkEval(b, "2");
});

testCase(2, function () {
var o = {a: null}; o.a ??= 5; checkEval(o.a, "5");
});

testCase(3, function () {
var o = {a: 0}; o.a ??= 5; checkEval(o.a, "0");
});

testCase(4, function () {
var o = {a: null}; o['a'] ??= 5; checkEval(o.a, "5");
});

testCase(5, function () {
var a = 1; checkEval((a ??= 5), "1");
});

testCase(6, function () {
var a = null; checkEval((a ??= 5), "5");
});

testCase(7, function () {
const a = 1; checkEval(a ??= 2, "1");
});

testCase(8, function () {
checkThrows("TypeError", function () {
const a = null; a ??= 2
});
});

;__ce.end(undefined);
