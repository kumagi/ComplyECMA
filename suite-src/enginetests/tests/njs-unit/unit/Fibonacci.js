/*---
description: njs unit::Fibonacci
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var n = 50, x, i, j, k;for(i=0,j=1,k=0; k<n; i=j,j=x,k++ ){ x=i+j } checkEval(x, "20365011074");
});

testCase(1, function () {
checkEval(3 + 'abc' + 'def' + null + true + false + undefined, "3abcdefnulltruefalseundefined");
});

testCase(2, function () {
var a = 0; do a++; while (a < 5) if (a == 5) a = 7.33 
else a = 8; while (a < 10) a++; checkEval(a, "10.33");
});

testCase(3, function () {
checkEval(typeof null, "object");
});

testCase(4, function () {
checkEval(typeof undefined, "undefined");
});

testCase(5, function () {
checkEval(typeof false, "boolean");
});

testCase(6, function () {
checkEval(typeof true, "boolean");
});

testCase(7, function () {
checkEval(typeof 0, "number");
});

testCase(8, function () {
checkEval(typeof -1, "number");
});

testCase(9, function () {
checkEval(typeof Infinity, "number");
});

testCase(10, function () {
checkEval(typeof NaN, "number");
});

testCase(11, function () {
checkEval(typeof 'a', "string");
});

testCase(12, function () {
checkEval(typeof {}, "object");
});

testCase(13, function () {
checkEval(typeof Object(), "object");
});

testCase(14, function () {
checkEval(typeof [], "object");
});

;__ce.end(undefined);
