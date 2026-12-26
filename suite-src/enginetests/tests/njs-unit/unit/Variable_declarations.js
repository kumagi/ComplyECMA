/*---
description: njs unit::Variable_declarations
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(evalText("var x"), "undefined");
});

testCase(1, function () {
checkEval(evalText("var x;"), "undefined");
});

testCase(2, function () {
checkEval(evalText("var x;;"), "undefined");
});

testCase(3, function () {
checkEval(evalText("var x = 0"), "undefined");
});

testCase(4, function () {
checkEval(evalText("var x = 0;"), "undefined");
});

testCase(5, function () {
checkEval(evalText("var x = 0;;"), "undefined");
});

testCase(6, function () {
checkThrows("SyntaxError", "var; a");
});

testCase(7, function () {
checkThrows("SyntaxError", "var + a");
});

testCase(8, function () {
checkThrows("SyntaxError", "//\r\n; var + a");
});

testCase(9, function () {
checkThrows("SyntaxError", "/*\n*/; var + a");
});

testCase(10, function () {
var 
 a 
 = 1; checkEval(a, "1");
});

testCase(11, function () {
var 
 a, 
 b; checkEval(b, "undefined");
});

testCase(12, function () {
var from = 2; checkEval(from + 2, "4");
});

testCase(13, function () {
checkThrows("SyntaxError", "var a / =");
});

testCase(14, function () {
var a = 1; var b; checkEval(a, "1");
});

;__ce.end(undefined);
