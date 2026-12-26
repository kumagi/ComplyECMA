/*---
description: njs unit::test_68
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(parseFloat('-5.7e+abc'), "-5.7");
});

testCase(1, function () {
checkEval(parseFloat('5' + '0'.repeat(200)), "5e+200");
});

testCase(2, function () {
checkEval(parseFloat('500_000_000'), "500");
});

testCase(3, function () {
let out = [];for (let a = function() { var z; }, b = 0; b < 2; b++) {    out.push(() => b);} checkEval(out[0]() + ',' + out[1](), "0,1");
});

testCase(4, function () {
let out = [];for (let a = 1, b = function() { var z; }, c = 0; c < 2; c++) {    out.push(() => c);} checkEval(out[0]() + ',' + out[1](), "0,1");
});

testCase(5, function () {
let out = [];for (var a = function() { let z; }, b = 0; b < 2; b++) {    out.push(() => b);} checkEval(out[0]() + ',' + out[1](), "2,2");
});

testCase(8, function () {
let a = function() { var z; }, b = 0;for (; b < 2; b++) {} checkEval(b, "2");
});

testCase(9, function () {
checkThrows("SyntaxError", "let a = function() { var ; }, b = 0;");
});

testCase(10, function () {
let arr = [], res = [];for (let i = 0; arr.push(() => i), i < 10; i++) {}for (let k = 0; k < 10; k++) {res.push(arr[k]())}checkEval(res, "0,1,2,3,4,5,6,7,8,9");
});

testCase(11, function () {
var c = [];for (let i = 0; i < 3; i++) {    function g() { return i; } c.push(g);} checkEval(c.map(f => f()), "0,1,2");
});

testCase(12, function () {
var c = [];for (let i = 0; i < 2; i++) { function g() {} c.push(g); }checkEval(c[0] === c[1], "false");
});

testCase(13, function () {
var c = [];for (let k in {a: 1, b: 2}) {    function g() { return k; } c.push(g);} checkEval(c.map(f => f()), "a,b");
});

testCase(14, function () {
var c = [];for (let i = 0; i < 2; i++) {    switch (i) {    default: function g() { return i; } c.push(g);    }} checkEval(c.map(f => f()), "0,1");
});

;__ce.end(undefined);
