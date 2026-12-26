/*---
description: njs unit::let_and_const
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
checkThrows("SyntaxError", "var const = 123");
});

testCase(2, function () {
var async;function f() {    async
    function foo() {}}checkEval(f(), "undefined");
});

testCase(3, function () {
var async;function f() {    async;    function foo() {}}checkEval(f(), "undefined");
});

testCase(4, function () {
checkEval(evalText("var async;async\nfunction foo() {}"), "undefined");
});

testCase(5, function () {
checkThrows("SyntaxError", "new\"");
});

testCase(6, function () {
checkThrows("SyntaxError", "new\"\\UFFFF");
});

testCase(7, function () {
checkThrows("SyntaxError", "new/la");
});

testCase(8, function () {
checkThrows("SyntaxError", "{name; {/ / /}");
});

testCase(9, function () {
checkThrows("SyntaxError", "[(]");
});

testCase(10, function () {
checkThrows("SyntaxError", "switch () {}");
});

testCase(11, function () {
checkThrows("SyntaxError", "switch ([(]) {}");
});

testCase(12, function () {
checkThrows("SyntaxError", "{{}{-}");
});

testCase(13, function () {
checkThrows("SyntaxError", "{{}{+}");
});

testCase(14, function () {
checkThrows("SyntaxError", "{{}{delete}");
});

;__ce.end(undefined);
