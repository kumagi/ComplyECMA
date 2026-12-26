/*---
description: njs unit::Optional_chaining_ternary_disambiguation
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var r = 1 ? .5 : 2; checkEval(r, "0.5");
});

testCase(1, function () {
var r = 0 ? .5 : 2; checkEval(r, "2");
});

testCase(2, function () {
checkThrows("SyntaxError", "var a = {b: 1}; a?.b : 2");
});

testCase(3, function () {
var o = {c: 3}; var r = o ? o?.c : 0; checkEval(r, "3");
});

testCase(7, function () {
checkThrows("SyntaxError", "function F(){}; new F?.()");
});

testCase(8, function () {
checkThrows("SyntaxError", "var o = {m: function() {}}; new o?.m()");
});

testCase(9, function () {
checkThrows("SyntaxError", "var o = {m: function() {}}; new o.m?.()");
});

testCase(10, function () {
var a = true; checkEval(a = -~!a, "1");
});

testCase(11, function () {
checkEval(12 & 6, "4");
});

testCase(12, function () {
checkEval(-1 & 65536, "65536");
});

testCase(13, function () {
checkEval(-2147483648 & 65536, "0");
});

testCase(14, function () {
checkEval(9223372036854775808 & 65536, "0");
});

;__ce.end(undefined);
