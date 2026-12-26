/*---
description: njs unit::start
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "@");
});

testCase(1, function () {
checkThrows("SyntaxError", "}");
});

testCase(2, function () {
checkThrows("SyntaxError", "1}");
});

testCase(3, function () {
/***/;checkEval(1, "1");/*
**/
});

testCase(4, function () {
/***/;checkEval(1, "1");//  
});

testCase(5, function () {
checkThrows("SyntaxError", ">");
});

testCase(6, function () {
checkThrows("SyntaxError", ">>");
});

testCase(7, function () {
checkThrows("SyntaxError", ">>>");
});

testCase(8, function () {
checkThrows("SyntaxError", "==");
});

testCase(9, function () {
checkThrows("SyntaxError", "?");
});

;__ce.end(undefined);
