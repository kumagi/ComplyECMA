/*---
description: go-quickjs TestEvalInAParameterDefault
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "function f(p = eval(\"var arguments\")) {} f()");
});

testCase(1, function () {
checkThrows("SyntaxError", "function f(p = eval(\"var arguments\")) { let arguments; } f()");
});

testCase(2, function () {
checkThrows("SyntaxError", "function f(arguments, p = eval(\"var arguments\")) {} f()");
});

testCase(3, function () {
checkThrows("SyntaxError", "function f(a, p = eval(\"var a\")) {} f()");
});

testCase(4, function () {
checkThrows("SyntaxError", "function f(p = eval(\"function arguments() {}\")) {} f()");
});

testCase(5, function () {
function f(p = eval("var q = 1")) { return p } checkEval(String(f()), "undefined");
});

testCase(6, function () {
function f(p = eval("1 + 1")) { return p } checkEval(String(f()), "2");
});

testCase(7, function () {
function f(p = arguments[0]) { return p } checkEval(String(f(7)), "7");
});

testCase(8, function () {
function f(p = 1) { let arguments = 5; return arguments } checkEval(String(f()), "5");
});

testCase(9, function () {
function f() { let arguments = 1; return arguments } checkEval(String(f()), "1");
});

testCase(10, function () {
function f() { function arguments() { return 2 } return arguments() } checkEval(String(f()), "2");
});

testCase(11, function () {
function f(arguments) { return arguments } checkEval(String(f(3)), "3");
});

;__ce.end(undefined);
