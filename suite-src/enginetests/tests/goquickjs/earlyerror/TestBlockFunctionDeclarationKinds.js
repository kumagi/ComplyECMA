/*---
description: go-quickjs TestBlockFunctionDeclarationKinds
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
checkThrows("SyntaxError", "throw 0; { var f; function* f() {} }");
});

testCase(6, function () {
checkThrows("SyntaxError", "throw 0; { var f; function f() {} }");
});

testCase(7, function () {
checkThrows("SyntaxError", "throw 0; { function f() {} var f; }");
});

testCase(8, function () {
checkThrows("SyntaxError", "throw 0; { function f() {} { var f; } }");
});

testCase(9, function () {
checkThrows("SyntaxError", "throw 0; function g() { { function f() {} { var f; } } }");
});

testCase(10, function () {
{ async function f() {} } checkEval("ok", "ok");
});

testCase(11, function () {
var f; { function f() {} } checkEval("ok", "ok");
});

testCase(12, function () {
function g() { var f; { function f() {} } } checkEval("ok", "ok");
});

testCase(13, function () {
{ function f() {} function f() {} } checkEval("ok", "ok");
});

testCase(14, function () {
checkEval((function () { { function f() { return 1 } } return f() })(), "1");
});

testCase(15, function () {
var f; async function f() {} checkEval("ok", "ok");
});

testCase(16, function () {
async function f() {} var f; checkEval("ok", "ok");
});

testCase(17, function () {
function g() { var f; function* f() {} } checkEval("ok", "ok");
});

testCase(18, function () {
{ let a; async function b() {} } checkEval("ok", "ok");
});

;__ce.end(undefined);
