/*---
description: go-quickjs TestTypeOf
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(typeof 1, "number");
});

testCase(1, function () {
checkEval(typeof 'a', "string");
});

testCase(2, function () {
checkEval(typeof true, "boolean");
});

testCase(3, function () {
checkEval(typeof undefined, "undefined");
});

testCase(4, function () {
checkEval(typeof null, "object");
});

testCase(5, function () {
checkEval(typeof {}, "object");
});

testCase(6, function () {
checkEval(typeof [], "object");
});

testCase(7, function () {
checkEval(typeof function(){}, "function");
});

testCase(8, function () {
checkEval(typeof Symbol(), "symbol");
});

testCase(9, function () {
checkEval(typeof 1n, "bigint");
});

testCase(10, function () {
checkEval(typeof notDeclaredAnywhere, "undefined");
});

;__ce.end(undefined);
