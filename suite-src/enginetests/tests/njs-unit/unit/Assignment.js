/*---
description: njs unit::Assignment
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a, b = (a = [2]) * (3 * 4); checkEval(a +' '+ b, "2 24");
});

testCase(1, function () {
var a = 1; var b = a += 1; checkEval(b, "2");
});

testCase(2, function () {
var a = 1; var b = a -= 1; checkEval(b, "0");
});

testCase(3, function () {
var a = 1; var b = a <<= 1; checkEval(b, "2");
});

testCase(4, function () {
var a = 1; function f(x) { a = x; return 2 }; checkEval(a+f(5)+' '+a, "3 5");
});

testCase(5, function () {
var a = 1; function f(x) { a = x; return 2 }; checkEval(a += f(5), "3");
});

testCase(6, function () {
var src = 'var a=1;return a+' + '('.repeat(256)+ '0+'.repeat(256) + '(a=2)' + ')'.repeat(256);checkEval((new Function(src))(), "3");
});

testCase(7, function () {
var src = 'var a=1;a+=' + '('.repeat(256)+ '0+'.repeat(256) + '(a=2)' + ')'.repeat(256) + ';return a';checkEval((new Function(src))(), "3");
});

testCase(8, function () {
var src = 'var i=0,a=[];a[i]=' + '['.repeat(256)+ '(i=1)' + ']'.repeat(256)+ ';return a[0] !== undefined && a[1] === undefined';checkEval((new Function(src))(), "true");
});

testCase(9, function () {
var x; checkEval(x in (x = 1, [1, 2, 3]), "false");
});

;__ce.end(undefined);
