/*---
description: njs unit::Variable_declarations_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
a = 1;for(;a;a--)var a; checkEval(a, "0");
});

testCase(1, function () {
checkEval(evalText("if(1)if(0){0?0:0}else\nvar a\nelse\nvar b"), "undefined");
});

testCase(2, function () {
var a = 1; var a; checkEval(a, "1");
});

testCase(3, function () {
checkEval((function (x) {if (x) { var a = 3; return a} else { var a = 4; return a}})(1), "3");
});

testCase(4, function () {
checkEval((function (x) {if (x) { var a = 3; return a} else { var a = 4; return a}})(0), "4");
});

testCase(5, function () {
function f(){return 2}; var f; checkEval(f(), "2");
});

testCase(6, function () {
checkThrows("TypeError", function () {
function f(){return 2}; var f = 1; f()
});
});

testCase(7, function () {
function f(){return 1}; function f(){return 2}; checkEval(f(), "2");
});

testCase(8, function () {
var f = 1; function f() {}; checkEval(f, "1");
});

testCase(9, function () {
checkThrows("TypeError", function () {
function f(a) {return function (x) {return a(x)}} f(1)(0)
});
});

testCase(14, function () {
var x = function() { this.foo = 42; };var result = new x(x = 1);checkEval([x, result.foo], "1,42");
});

;__ce.end(undefined);
