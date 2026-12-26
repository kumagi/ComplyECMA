/*---
description: njs unit::const_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("ReferenceError", function () {
(function() {function f() {return x + 1}function abc() {f()};abc();const x = 1;}())
});
});

testCase(1, function () {
checkThrows("SyntaxError", "if (false) const x = 1");
});

testCase(2, function () {
checkThrows("SyntaxError", "while (false) const x = 1");
});

testCase(3, function () {
checkThrows("SyntaxError", "for (;;) const x = 1");
});

testCase(4, function () {
checkThrows("SyntaxError", "try {} catch (e) {const e = 1}");
});

testCase(5, function () {
let arr = []; const x = 2;switch(true) {default: const x = 1; arr.push(x)}arr.push(x); checkEval(arr, "1,2");
});

testCase(6, function () {
checkThrows("TypeError", function () {
let res;switch(true) {case true: const x = 1; default: x = 2; res = x} res
});
});

testCase(7, function () {
checkThrows("SyntaxError", "const null");
});

testCase(8, function () {
checkThrows("SyntaxError", "const continue");
});

testCase(9, function () {
checkThrows("SyntaxError", "const undefined");
});

testCase(10, function () {
const a = 1; checkEval(globalThis.a, "undefined");
});

testCase(11, function () {
checkThrows("ReferenceError", function () {
if (false) {x = 2} else {x = 1} const x = 0
});
});

testCase(12, function () {
checkThrows("SyntaxError", "const const");
});

;__ce.end(undefined);
