/*---
description: njs unit::RegExp
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "/");
});

testCase(1, function () {
checkThrows("SyntaxError", "/a\n/");
});

testCase(2, function () {
checkThrows("SyntaxError", "/a\r/");
});

testCase(3, function () {
checkEval(/a\q/, "/a\\q/");
});

testCase(4, function () {
checkEval(/\\/, "/\\\\/");
});

testCase(5, function () {
checkThrows("SyntaxError", "/\\\\\\/");
});

testCase(6, function () {
checkEval(/\\\\/, "/\\\\\\\\/");
});

testCase(7, function () {
checkEval(/\\\//
, "/\\\\\\//");
});

testCase(8, function () {
checkEval(/[A-Z/]/, "/[A-Z/]/");
});

testCase(9, function () {
checkEval(/a/gim, "/a/gim");
});

testCase(10, function () {
checkEval(/a/y, "/a/y");
});

testCase(11, function () {
checkThrows("SyntaxError", "/[A-Z\n]/");
});

testCase(12, function () {
checkThrows("SyntaxError", "/[A-Z\\\n]/");
});

testCase(13, function () {
checkThrows("SyntaxError", "/\\\n/");
});

testCase(14, function () {
checkThrows("SyntaxError", "/./x");
});

;__ce.end(undefined);
