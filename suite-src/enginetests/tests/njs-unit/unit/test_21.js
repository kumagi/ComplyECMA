/*---
description: njs unit::test_21
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a; a = b + 1; var b; checkEval(a +' '+ b, "NaN undefined");
});

testCase(1, function () {
checkThrows("SyntaxError", "var a += 1");
});

testCase(2, function () {
checkEval(evalText("var a = a + 1"), "undefined");
});

testCase(3, function () {
var a; a = b + 1; var b = 1; checkEval(a +' '+ b, "NaN 1");
});

testCase(4, function () {
var a; checkEval((a) = 1, "1");
});

testCase(5, function () {
checkThrows("ReferenceError", function () {
a
});
});

testCase(6, function () {
checkThrows("ReferenceError", function () {

a
});
});

testCase(7, function () {
checkThrows("ReferenceError", function () {


a
});
});

testCase(8, function () {
checkThrows("ReferenceError", function () {
a + a
});
});

testCase(9, function () {
checkThrows("ReferenceError", function () {
a = b + 1
});
});

testCase(10, function () {
checkThrows("ReferenceError", function () {
a = a + 1
});
});

testCase(11, function () {
checkThrows("ReferenceError", function () {
a += 1
});
});

testCase(13, function () {
checkEval(evalText("var a = 1"), "undefined");
});

testCase(14, function () {
var a = 1; checkEval(a = (a = 2) + a, "4");
});

;__ce.end(undefined);
