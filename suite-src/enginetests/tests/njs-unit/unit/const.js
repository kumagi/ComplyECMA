/*---
description: njs unit::const
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "const x");
});

testCase(1, function () {
const x = 1; checkEval(x, "1");
});

testCase(2, function () {
checkThrows("TypeError", function () {
const x = 1; x = 1
});
});

testCase(3, function () {
checkThrows("SyntaxError", "function abc() {const x}");
});

testCase(4, function () {
const x = [123]; checkEval(x, "123");
});

testCase(6, function () {
checkThrows("ReferenceError", function () {
const x = (() => x)()
});
});

testCase(7, function () {
checkThrows("ReferenceError", function () {
x; const x = 123
});
});

testCase(8, function () {
checkThrows("ReferenceError", function () {
const x = x + 123
});
});

testCase(9, function () {
checkThrows("SyntaxError", "const x; var x");
});

testCase(10, function () {
checkThrows("SyntaxError", "const x; let x");
});

testCase(11, function () {
checkThrows("SyntaxError", "let x; const x");
});

testCase(12, function () {
checkThrows("SyntaxError", "const x = 1; function x() {}");
});

testCase(13, function () {
checkThrows("SyntaxError", "function x() {} const x = 1");
});

testCase(14, function () {
checkThrows("SyntaxError", "function x() {const x; var x}");
});

;__ce.end(undefined);
