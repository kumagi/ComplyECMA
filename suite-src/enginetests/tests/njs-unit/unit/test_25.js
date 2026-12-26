/*---
description: njs unit::test_25
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {true:1}; o[true]++; checkEval(o.true, "2");
});

testCase(1, function () {
var o = {false:1}; o[false]++; checkEval(o.false, "2");
});

testCase(2, function () {
var o = {undefined:1}; o[undefined]++; checkEval(o.undefined, "2");
});

testCase(3, function () {
var o = {'5':1}; o[5]++; checkEval(o[5], "2");
});

testCase(4, function () {
var o = {a:1}; o[{toString:()=>'a'}]++; checkEval(o.a, "2");
});

testCase(5, function () {
checkThrows("TypeError", function () {
var a = undefined; a.b++; a.b
});
});

testCase(6, function () {
checkThrows("TypeError", function () {
var a = null; a.b++; a.b
});
});

testCase(9, function () {
var n = 1, o = { p: n += 1 }; checkEval(o.p, "2");
});

testCase(10, function () {
var a = {}; a.b = {}; a.b.c = 1; checkEval(a.b['c'], "1");
});

testCase(11, function () {
var a = {}; a.b = {}; a.b.c = 1; checkEval(a['b']['c'], "1");
});

testCase(12, function () {
var a = {}; a.b = {}; var c = 'd'; a.b.d = 1; checkEval(a['b'][c], "1");
});

testCase(13, function () {
var a = {}; a.b = 1; var c = a.b++; checkEval(a.b +' '+ c, "2 1");
});

;__ce.end(undefined);
