/*---
description: njs unit::Object_shorthand_methods_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = Object.create({a:1}); o.a = 2; delete o.a; checkEval(o.a, "1");
});

testCase(1, function () {
checkEval(delete Array.name, "true");
});

testCase(2, function () {
checkEval(delete Math.max, "true");
});

testCase(3, function () {
checkEval(delete Math.max.length, "true");
});

testCase(4, function () {
checkEval([delete 1..toFixed, 1..toFixed(1)], "true,1.0");
});

testCase(5, function () {
checkEval([delete true.toString, Boolean.prototype.hasOwnProperty('toString')], "true,true");
});

testCase(6, function () {
checkEval([delete Symbol('a').description, Symbol('a').description], "true,a");
});

testCase(7, function () {
function f(a,b) {} checkEval([f.length, delete f.length, f.length, delete f.length], "2,true,0,true");
});

testCase(8, function () {
var o1 = {a:1,b:2}, o2 = {c:3}; checkEval(o1.a + o2.c, "4");
});

testCase(9, function () {
checkThrows("SyntaxError", "({[]:1})");
});

testCase(10, function () {
checkEval(({'AB\ncd':1})['AB\ncd'], "1");
});

;__ce.end(undefined);
