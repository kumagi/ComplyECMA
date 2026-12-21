/*---
description: go-quickjs TestRegExpPropertyEscapes
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String(/\p{Script=Latin}/u.test("a")), "true");
});

testCase(1, function () {
checkEval(String(/\p{Script=Latn}/u.test("a")), "true");
});

testCase(2, function () {
checkEval(String(/\p{sc=Latn}/u.test("a")), "true");
});

testCase(3, function () {
checkEval(String(/\p{sc=Grek}/u.test("α")), "true");
});

testCase(4, function () {
checkEval(String(/\p{Script=Han}/u.test("一")), "true");
});

testCase(5, function () {
checkEval(String(/\p{Script=Hani}/u.test("一")), "true");
});

testCase(6, function () {
checkEval(String(/\p{General_Category=Lowercase_Letter}/u.test("a")), "true");
});

testCase(7, function () {
checkEval(String(/\p{gc=Ll}/u.test("a")), "true");
});

testCase(8, function () {
checkEval(String(/\p{Lowercase_Letter}/u.test("a")), "true");
});

testCase(9, function () {
checkEval(String(/\p{Lu}/u.test("A")) + "," + String(/\p{Lu}/u.test("a")), "true,false");
});

testCase(10, function () {
checkEval(String(/\p{Alpha}/u.test("a")) + "," + String(/\p{Alpha}/u.test("1")), "true,false");
});

testCase(11, function () {
checkEval(String(/\p{Alphabetic}/u.test("a")), "true");
});

testCase(12, function () {
checkEval(String(/\p{AHex}/u.test("f")) + "," + String(/\p{AHex}/u.test("g")), "true,false");
});

testCase(13, function () {
checkEval(String(/\p{White_Space}/u.test(" ")), "true");
});

testCase(14, function () {
checkEval(String(/\p{Cased}/u.test("a")) + "," + String(/\p{Cased}/u.test("1")), "true,false");
});

testCase(15, function () {
checkEval(String(/\p{ID_Start}/u.test("a")) + "," + String(/\p{ID_Start}/u.test("$")), "true,false");
});

testCase(16, function () {
checkEval(String(/\p{Any}/u.test("x")) + "," + String(/\p{ASCII}/u.test("x")), "true,true");
});

testCase(17, function () {
checkEval(String(/\P{Script=Latn}/u.test("a")), "false");
});

testCase(18, function () {
checkEval(String(/\P{Lu}/u.test("a")), "true");
});

testCase(19, function () {
checkThrows("SyntaxError", "/\\p{Nope}/u");
});

testCase(20, function () {
checkThrows("SyntaxError", "/\\p{Script=Nope}/u");
});

testCase(21, function () {
checkThrows("SyntaxError", "/\\p{gc=Nope}/u");
});

;__ce.end(undefined);
