/*---
description: njs unit::Recursive_fibonacci
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function fibo(n) {    if (n > 1)        return fibo(n-1) + fibo(n-2)
     return 1}checkEval(fibo(10), "89");
});

testCase(1, function () {
function fibo(n) {    if (n > 1)        return fibo(n-1) + fibo(n-2)
     return '.'}checkEval(fibo(10).length, "89");
});

testCase(2, function () {
function fibo(n) {    if (n > 1)        return fibo(n-1) + fibo(n-2)
     return 1}checkEval(fibo('10'), "89");
});

testCase(3, function () {
function add(a, b) { return a + b }function mul(a, b) { return a * b }function f(a, b) {    return a + mul(add(1, 2), add(2, 3)) + b}checkEval(f(30, 70), "115");
});

testCase(4, function () {
function a(x, y) { return x + y }function b(x, y) { return x * y }checkEval(a(3, b(4, 5)), "23");
});

testCase(5, function () {
function x(n) { return n }; checkEval(x('12'.substr(1)), "2");
});

testCase(6, function () {
function f(a) { a *= 2 } checkEval(f(10), "undefined");
});

testCase(7, function () {
function f() { return 5 } checkEval(f(), "5");
});

testCase(8, function () {
function g(x) { return x + 1 }function f(x) { return x } checkEval(f(g)(2), "3");
});

testCase(9, function () {
function f() { return 5 } checkEval(f(1), "5");
});

testCase(10, function () {
function f() {} checkEval(f(), "undefined");
});

testCase(11, function () {
function f() {;} checkEval(f(), "undefined");
});

testCase(12, function () {
function f(){return} checkEval(f(), "undefined");
});

testCase(13, function () {
function f(){return;} checkEval(f(), "undefined");
});

testCase(14, function () {
function f(){return
1} checkEval(f(), "undefined");
});

;__ce.end(undefined);
