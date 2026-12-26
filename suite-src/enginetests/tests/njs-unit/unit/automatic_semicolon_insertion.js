/*---
description: njs unit::automatic_semicolon_insertion
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "(a\n--");
});

testCase(1, function () {
checkThrows("SyntaxError", "(a\n++");
});

testCase(2, function () {
var x = 0, y = 2; x
--
y; checkEval([x,y], "0,1");
});

testCase(3, function () {
checkEval(evalText("function f() {return\n}"), "undefined");
});

testCase(4, function () {
checkEval(evalText("if (0);"), "undefined");
});

testCase(5, function () {
checkEval(evalText("if (0) {}"), "undefined");
});

testCase(6, function () {
checkEval(evalText("if (0);else;"), "undefined");
});

testCase(7, function () {
var a = 1; if (true); else a = 2; checkEval(a, "1");
});

testCase(8, function () {
var a = 1; if (false); else a = 2; checkEval(a, "2");
});

testCase(9, function () {
var a = 1; if (true) a = 2; else a = 3; checkEval(a, "2");
});

testCase(10, function () {
var a = 3; if (true) if (false); else a = 2; checkEval(a, "2");
});

testCase(11, function () {
var a = 3; if (true) if (false); else; a = 2; checkEval(a, "2");
});

testCase(12, function () {
var a = [3], b; if (1==1||2==2) { b = '1'+'2'+a[0] }; checkEval(b, "123");
});

testCase(13, function () {
checkThrows("SyntaxError", "(function(){ if(true) return 1 else return 0; })()");
});

testCase(14, function () {
checkEval((function(){ if(true) return 1; else return 0; })(), "1");
});

;__ce.end(undefined);
