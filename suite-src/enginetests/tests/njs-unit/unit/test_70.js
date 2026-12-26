/*---
description: njs unit::test_70
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var c = [];for (let i = 0; i < 2; i++) {    function g(k) { return k ? g(k - 1) : i; } c.push(g);} checkEval(c.map(f => f(2)), "0,1");
});

testCase(1, function () {
var c = [];for (let i = 0; i < 2; i++) {    function g() { return i; } c.push(() => g());} checkEval(c.map(f => f()), "0,1");
});

testCase(2, function () {
let res = [];for (let n in [1,2,3]) {res.push(n)}checkEval(res, "0,1,2");
});

testCase(3, function () {
let arr = [], res = [];for (let n in [1,2,3]) {    arr.push(() => n);}for (let n in arr) {    res.push(arr[n]());}checkEval(res, "0,1,2");
});

testCase(4, function () {
let arr = [];for (let n in [1,2,3]) {    let n = 1;    arr.push(n);}checkEval(arr, "1,1,1");
});

testCase(5, function () {
checkThrows("ReferenceError", function () {
for (let n in [1,2,3]) {    let n = n + 1;}
});
});

testCase(6, function () {
checkThrows("ReferenceError", function () {
for (let n in [1,2,3]) {}n
});
});

testCase(7, function () {
checkThrows("ReferenceError", function () {
for (let n in [1,n,3]) {}
});
});

testCase(8, function () {
checkThrows("ReferenceError", function () {
(function() {function f() {return x + 1}function abc() {f()};abc();let x;}())
});
});

testCase(9, function () {
checkThrows("ReferenceError", function () {
function func() {var x = 1; {let x = x + 1} } func()
});
});

testCase(10, function () {
checkThrows("SyntaxError", "if (false) let x = 1");
});

testCase(11, function () {
checkThrows("SyntaxError", "while (false) let x = 1");
});

testCase(12, function () {
checkThrows("SyntaxError", "for (;;) let x = 1");
});

testCase(13, function () {
checkThrows("SyntaxError", "try {} catch (e) {let e}");
});

testCase(14, function () {
let arr = [], x = 2;switch(true) {default: let x = 1; arr.push(x)}arr.push(x); checkEval(arr, "1,2");
});

;__ce.end(undefined);
