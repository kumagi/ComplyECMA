/*---
description: njs unit::let_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function f() {var result = 0;try {result = 1; x; let x = 2} catch (e) {return result}}checkEval(f(), "1");
});

testCase(2, function () {
checkThrows("ReferenceError", function () {
let x = (() => x)()
});
});

testCase(3, function () {
checkThrows("ReferenceError", function () {
x; let x
});
});

testCase(4, function () {
checkThrows("ReferenceError", function () {
x; let x = 123
});
});

testCase(5, function () {
checkThrows("ReferenceError", function () {
let x = x + 123
});
});

testCase(6, function () {
checkThrows("ReferenceError", function () {
let x = (x, 1)
});
});

testCase(7, function () {
checkThrows("ReferenceError", function () {
let x = x
});
});

testCase(8, function () {
checkThrows("SyntaxError", "let x; var x");
});

testCase(9, function () {
checkThrows("SyntaxError", "var x; let x");
});

testCase(10, function () {
checkThrows("SyntaxError", "let x; function x() {}");
});

testCase(11, function () {
checkThrows("SyntaxError", "function x() {} let x");
});

testCase(12, function () {
checkThrows("SyntaxError", "function x() {let x; var x}");
});

testCase(13, function () {
checkThrows("SyntaxError", "function x() {var x; let x}");
});

testCase(14, function () {
checkEval(evalText("var x = function f() {let f}"), "undefined");
});

;__ce.end(undefined);
