/*---
description: njs unit::const_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "function x() {var x; const x}");
});

testCase(1, function () {
checkEval(evalText("const x = function f() {const f = 1}"), "undefined");
});

testCase(2, function () {
let res; const x = 1;{const x = 2; res = x}checkEval([x, res], "1,2");
});

testCase(3, function () {
let res; const x = 1;if (true) {const x = 2; res = x}checkEval([x, res], "1,2");
});

testCase(4, function () {
function func() {return x}const x = 123;checkEval(func(), "123");
});

testCase(5, function () {
checkThrows("ReferenceError", function () {
function func() {return x}func();const x = 123
});
});

testCase(6, function () {
function func() {return () => x}const x = 123;checkEval(func()(), "123");
});

testCase(7, function () {
checkThrows("TypeError", function () {
function func() {return () => x++}const x = 123;func()()
});
});

testCase(8, function () {
checkThrows("TypeError", function () {
for (const i = 0; i < 1; i++) {}
});
});

testCase(9, function () {
let res = [];for (const n in [1,2,3]) {res.push(n)}checkEval(res, "0,1,2");
});

testCase(10, function () {
let arr = [], res = [];for (const n in [1,2,3]) {    arr.push(() => n);}for (let n in arr) {    res.push(arr[n]());}checkEval(res, "0,1,2");
});

testCase(11, function () {
let arr = [];for (const n in [1,2,3]) {    let n = 1;    arr.push(n);}checkEval(arr, "1,1,1");
});

testCase(12, function () {
checkThrows("ReferenceError", function () {
for (const n in [1,2,3]) {    let n = n + 1;}
});
});

testCase(13, function () {
checkThrows("ReferenceError", function () {
for (const n in [1,2,3]) {}n
});
});

testCase(14, function () {
checkThrows("ReferenceError", function () {
for (const n in [1,n,3]) {}
});
});

;__ce.end(undefined);
