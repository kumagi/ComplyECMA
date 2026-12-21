/*---
description: go-quickjs TestAssignmentTargetMustBeAReference
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "throw 0; var a, b, c; (a = b) = c;");
});

testCase(1, function () {
checkThrows("SyntaxError", "throw 0; var a, b, c; ((a = b)) = c;");
});

testCase(2, function () {
checkThrows("SyntaxError", "throw 0; ({}) = 1;");
});

testCase(3, function () {
checkThrows("SyntaxError", "throw 0; ([]) = 1;");
});

testCase(4, function () {
checkThrows("SyntaxError", "throw 0; (function () {}) = 1;");
});

testCase(5, function () {
checkThrows("SyntaxError", "throw 0; 1 = 1;");
});

testCase(6, function () {
checkThrows("SyntaxError", "throw 0; (a, b) = 1;");
});

testCase(7, function () {
checkThrows("SyntaxError", "throw 0; () => ({}) = 1;");
});

testCase(8, function () {
var a; [a] = [1]; checkEval(String(a), "1");
});

testCase(9, function () {
var a; ({a} = {a: 5}); checkEval(String(a), "5");
});

testCase(10, function () {
var a; [a = 2] = []; checkEval(String(a), "2");
});

testCase(11, function () {
var o = {}; [o.x] = [3]; checkEval(String(o.x), "3");
});

testCase(12, function () {
var a; (a) = 7; checkEval(String(a), "7");
});

testCase(13, function () {
var o = {}; (o.x) = 8; checkEval(String(o.x), "8");
});

;__ce.end(undefined);
