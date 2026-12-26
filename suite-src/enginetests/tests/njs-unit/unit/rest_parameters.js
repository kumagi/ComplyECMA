/*---
description: njs unit::rest_parameters
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function myFoo(a,b,...other) { return other };checkEval(myFoo(1,2,3,4,5), "3,4,5");
});

testCase(1, function () {
checkThrows("SyntaxError", "function myFoo(a,b,...other, c) { return other };");
});

testCase(2, function () {
function sum(a, b, c, ...other) { return a+b+c+other[2] };checkEval(sum("one ",2," three ","four ","five ","the long enough sixth argument "), "one 2 three the long enough sixth argument ");
});

testCase(3, function () {
function myFoo1(a,...other) { return other };function myFoo2(a,b,...other) { return other };checkEval(myFoo1(1,2,3,4,5,myFoo2(1,2,3,4)), "2,3,4,5,3,4");
});

testCase(4, function () {
function myFoo(...other) { return (other instanceof Array) };checkEval(myFoo(1), "true");
});

testCase(5, function () {
function myFoo(a,...other) { return other.length };checkEval(myFoo(1,2,3,4,5), "4");
});

testCase(6, function () {
function myFoo(a,b,...other) { return other };checkEval(myFoo(1,2), "");
});

testCase(7, function () {
function f(...rest) {};function f(a, b) {return a + b};checkEval(f(1,2), "3");
});

testCase(8, function () {
function f() { function q() {} };function f() { };checkEval(f(), "undefined");
});

;__ce.end(undefined);
