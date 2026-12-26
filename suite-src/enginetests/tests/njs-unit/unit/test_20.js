/*---
description: njs unit::test_20
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a, b; a = 1 /* YES */
 checkEval(b = a + 2 
 
 + 1 
 + 3, "7");
});

testCase(1, function () {
var a, b; a = 1 // YES 
 checkEval(b = a + 2 
 
 + 1 
 + 3, "7");
});

testCase(2, function () {
var a; a = 0; checkEval(++ 
 a, "1");
});

testCase(3, function () {
var a; a = 0
 checkEval(++a, "1");
});

testCase(4, function () {
checkThrows("SyntaxError", "a = 0; a \n ++");
});

testCase(5, function () {
checkThrows("SyntaxError", "a = 0; a \n --");
});

testCase(6, function () {
var a = 0; checkEval(a 
 + 1, "1");
});

testCase(7, function () {
var a = 0; checkEval(a 
 +
 1, "1");
});

testCase(8, function () {
var a; checkEval(a = 1 ? 2 
 : 3, "2");
});

testCase(9, function () {
var a, b, c;a = 0 / 0; b = 1 / 0; c = -1 / 0; checkEval(a +' '+ b +' '+ c, "NaN Infinity -Infinity");
});

testCase(10, function () {
var a, b; a = (b = 7) + 5; var c; checkEval(a +' '+ b +' '+ c, "12 7 undefined");
});

testCase(11, function () {
var a, b = 1, c; checkEval(a +' '+ b +' '+ c, "undefined 1 undefined");
});

testCase(12, function () {
var a = 1, b = a + 1; checkEval(a +' '+ b, "1 2");
});

testCase(13, function () {
var a; checkEval(a = a = 1, "1");
});

testCase(14, function () {
var a = 1, 
 b; checkEval(a +' '+ b, "1 undefined");
});

;__ce.end(undefined);
