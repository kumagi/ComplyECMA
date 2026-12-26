/*---
description: njs unit::Symbol_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Symbol('desc') == Symbol('desc'), "false");
});

testCase(1, function () {
var syms = Array(6000).fill(0).map(() => Symbol());for (var i = 0; i < syms.length; i++) {    for (var j = i + 1; j < i + 3 && j < syms.length; j++) {        if (syms[i] === syms[j]) { throw `Failed: ${i} === ${j}`; }    }}checkEval(true, "true");
});

testCase(2, function () {
checkEval(Symbol() == true, "false");
});

testCase(3, function () {
checkEval(Symbol() == false, "false");
});

testCase(4, function () {
checkEval(Symbol() != true, "true");
});

testCase(5, function () {
checkEval(Symbol() != 0, "true");
});

testCase(6, function () {
checkEval(Symbol() != '', "true");
});

testCase(7, function () {
checkEval(Symbol() != undefined, "true");
});

testCase(8, function () {
checkEval(typeof Object(Symbol()), "object");
});

testCase(9, function () {
checkEval(typeof Object(Symbol('desc')), "object");
});

testCase(10, function () {
var x = Symbol(), o = Object(x); checkEval(x == o, "true");
});

testCase(11, function () {
var x = Symbol(), o = Object(x); checkEval(o == x, "true");
});

testCase(12, function () {
var x = Symbol(), o = Object(x); checkEval(x !== o, "true");
});

testCase(13, function () {
var x = Symbol(), o = Object(x); checkEval(x === o.valueOf(), "true");
});

testCase(14, function () {
var x = Symbol(); checkEval(Object(x) == Object(x), "false");
});

;__ce.end(undefined);
