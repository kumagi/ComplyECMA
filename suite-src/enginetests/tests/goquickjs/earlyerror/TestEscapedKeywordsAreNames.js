/*---
description: go-quickjs TestEscapedKeywordsAreNames
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "throw 0; ({ \\u0067et m() {} });");
});

testCase(1, function () {
checkThrows("SyntaxError", "throw 0; ({ \\u0073et m(v) {} });");
});

testCase(2, function () {
checkThrows("SyntaxError", "throw 0; ({ \\u0061sync m() {} });");
});

testCase(3, function () {
checkThrows("SyntaxError", "throw 0; class C { \\u0073tatic m() {} }");
});

testCase(4, function () {
checkThrows("SyntaxError", "throw 0; for (var x \\u006ff [1]) {}");
});

testCase(5, function () {
checkThrows("SyntaxError", "throw 0; \\u0076ar x = 1;");
});

testCase(6, function () {
checkThrows("SyntaxError", "throw 0; function* g() { \\u0079ield 1; }");
});

testCase(7, function () {
checkThrows("SyntaxError", "throw 0; \\u0066unction f() {}");
});

testCase(8, function () {
checkThrows("SyntaxError", "throw 0; \\u0063lass C {}");
});

testCase(9, function () {
checkThrows("SyntaxError", "throw 0; var x = fals\\u0065;");
});

testCase(10, function () {
checkThrows("SyntaxError", "throw 0; var x = tru\\u0065;");
});

testCase(11, function () {
checkThrows("SyntaxError", "throw 0; var x = nul\\u006C;");
});

testCase(12, function () {
checkThrows("SyntaxError", "throw 0; function f() { n\\u0065w.target }");
});

testCase(13, function () {
checkThrows("SyntaxError", "throw 0; fals\\u0065: 1;");
});

testCase(14, function () {
checkThrows("SyntaxError", "throw 0; \\u0069mport(\"m\");");
});

testCase(15, function () {
checkThrows("SyntaxError", "throw 0; \\u0061sync function f() {}");
});

testCase(16, function () {
checkThrows("SyntaxError", "throw 0; \\u006Cet x = 1;");
});

testCase(17, function () {
var get = 1; checkEval(String(get), "1");
});

testCase(18, function () {
var o = {get: 1}; checkEval(String(o.get), "1");
});

testCase(19, function () {
var async = 2; checkEval(String(async), "2");
});

testCase(20, function () {
checkEval(({get x() { return 1 }}).x + "", "1");
});

testCase(21, function () {
class C { static m() { return 1 } } checkEval(String(C.m()), "1");
});

testCase(22, function () {
for (var x of [1]) {} checkEval(String(x), "1");
});

testCase(23, function () {
var o = {}; o.\u0069f = 7; checkEval(String(o.if), "7");
});

testCase(24, function () {
var o = {\u0074rue: 1}; checkEval(String(o.true), "1");
});

testCase(25, function () {
var \u0061sync = 3; async function f() { return 1 }; checkEval(async + typeof f, "3function");
});

;__ce.end(undefined);
