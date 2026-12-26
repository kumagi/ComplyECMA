/*---
description: njs unit::test_23
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(2, function () {
var a, b; b = a; a = 1; checkEval(a +' '+ b, "1 undefined");
});

testCase(4, function () {
var a; a = 1; checkEval(a, "1");
});

testCase(5, function () {
var a = {}; checkEval(typeof a +' '+ a, "object [object Object]");
});

testCase(6, function () {
var a = {}; checkEval(a.b, "undefined");
});

testCase(7, function () {
var a = {}; a.b = 1 + 2; checkEval(a.b, "3");
});

testCase(8, function () {
var a = {}; checkEval(a['b'], "undefined");
});

testCase(9, function () {
checkThrows("TypeError", function () {
var a = {}; a.b.c
});
});

testCase(10, function () {
checkEval('a'[0], "a");
});

testCase(11, function () {
checkEval('a'[undefined], "undefined");
});

testCase(12, function () {
checkEval('a'[null], "undefined");
});

testCase(13, function () {
checkEval('a'[false], "undefined");
});

;__ce.end(undefined);
