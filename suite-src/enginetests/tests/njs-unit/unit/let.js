/*---
description: njs unit::let
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(evalText("let x"), "undefined");
});

testCase(1, function () {
let x = 123; checkEval(x, "123");
});

testCase(2, function () {
let x = [123]; checkEval(x, "123");
});

testCase(3, function () {
function f() {let x = 1; x; return x} checkEval(f(), "1");
});

testCase(4, function () {
function f() {const x = 1; x; return x} checkEval(f(), "1");
});

testCase(5, function () {
var result; {let x = 1; x; result = x} checkEval(result, "1");
});

testCase(6, function () {
function f() {let x; x; return x} checkEval(f(), "undefined");
});

testCase(7, function () {
function f() {let x = 1; x; x++; x; return x} checkEval(f(), "2");
});

testCase(8, function () {
function f() {let x = 1; {const x = 2; x;} x; return x}checkEval(f(), "1");
});

testCase(9, function () {
function f() {let x = 1; return () => {x; return x}}checkEval(f()(), "1");
});

testCase(10, function () {
function f() {let x = 1; if (true) {x;} return x} checkEval(f(), "1");
});

testCase(11, function () {
checkThrows("ReferenceError", function () {
function f() {x; let x = 1} f()
});
});

testCase(12, function () {
checkThrows("ReferenceError", function () {
function f() {x; const x = 1} f()
});
});

testCase(13, function () {
checkThrows("ReferenceError", function () {
function f() {let x = 1; {x; let x = 2}} f()
});
});

testCase(14, function () {
checkThrows("ReferenceError", function () {
function f() {function g() {x;} g(); let x = 1} f()
});
});

;__ce.end(undefined);
