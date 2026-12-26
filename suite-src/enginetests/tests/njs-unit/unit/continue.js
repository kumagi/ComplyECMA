/*---
description: njs unit::continue
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "continue");
});

testCase(1, function () {
checkThrows("SyntaxError", "\n{\ncontinue;\n}");
});

testCase(2, function () {
checkThrows("SyntaxError", "do continue while (false)");
});

testCase(3, function () {
checkEval(evalText("do continue; while (false)"), "undefined");
});

testCase(4, function () {
checkEval(evalText("do { continue } while (false)"), "undefined");
});

testCase(5, function () {
var i = 0; do if (i++ > 9) continue; while (i < 100); checkEval(i, "100");
});

testCase(6, function () {
checkEval(evalText("while (false) continue"), "undefined");
});

testCase(7, function () {
checkEval(evalText("while (false) continue;"), "undefined");
});

testCase(8, function () {
checkEval(evalText("while (false) { continue }"), "undefined");
});

testCase(9, function () {
var i = 0; while (i < 100) if (i++ > 9) continue; checkEval(i, "100");
});

testCase(10, function () {
checkEval(evalText("for ( ;null; ) continue"), "undefined");
});

testCase(11, function () {
checkEval(evalText("for ( ;null; ) continue;"), "undefined");
});

testCase(12, function () {
checkEval(evalText("for ( ;null; ) { continue }"), "undefined");
});

testCase(13, function () {
var i; for (i = 0; i < 100; i++) if (i > 9) continue; checkEval(i, "100");
});

testCase(14, function () {
checkEval(evalText("var a = [], i; for (i in a) continue"), "undefined");
});

;__ce.end(undefined);
