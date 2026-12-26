/*---
description: njs unit::Functions
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "return");
});

testCase(1, function () {
checkThrows("SyntaxError", "{return}");
});

testCase(2, function () {
checkThrows("SyntaxError", "\n{\nreturn;\n}");
});

testCase(3, function () {
checkThrows("SyntaxError", "function f () {return a +}");
});

testCase(4, function () {
checkThrows("SyntaxError", "`${function(){return n=>}}`");
});

testCase(5, function () {
checkThrows("SyntaxError", "(function(){return a +})");
});

testCase(7, function () {
checkEval(evalText("if (1) { function f(){}}"), "undefined");
});

testCase(8, function () {
checkThrows("SyntaxError", "while (1) function f() { }");
});

testCase(9, function () {
checkEval(evalText("while (1) { break; function f(){}}"), "undefined");
});

testCase(10, function () {
checkThrows("SyntaxError", "for (;;) function f() { }");
});

testCase(11, function () {
checkEval(evalText("for (;;) { break; function f(){}}"), "undefined");
});

testCase(12, function () {
checkThrows("SyntaxError", "do function f() { } while (0)");
});

;__ce.end(undefined);
