/*---
description: go-quickjs TestVariablesAndScoping
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = 1; checkEval(a, "1");
});

testCase(1, function () {
let a = 1; checkEval(a, "1");
});

testCase(2, function () {
const a = 1; checkEval(a, "1");
});

testCase(3, function () {
let a = 1; { let a = 2; } checkEval(a, "1");
});

testCase(4, function () {
var a = 1; a = 2; checkEval(a, "2");
});

testCase(5, function () {
let a = 1; a += 5; checkEval(a, "6");
});

testCase(6, function () {
let a = 10; a -= 3; a *= 2; checkEval(a, "14");
});

;__ce.end(undefined);
