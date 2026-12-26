/*---
description: njs unit::break
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "break");
});

testCase(1, function () {
checkThrows("SyntaxError", "{break}");
});

testCase(2, function () {
checkThrows("SyntaxError", "\nbreak");
});

testCase(3, function () {
checkThrows("SyntaxError", "do break while (true)");
});

testCase(4, function () {
checkEval(evalText("do break; while (true)"), "undefined");
});

testCase(5, function () {
checkEval(evalText("do { break } while (true)"), "undefined");
});

testCase(6, function () {
var i = 0; do if (i++ > 9) break; while (i < 100); checkEval(i, "11");
});

testCase(7, function () {
checkEval(evalText("while (true) break"), "undefined");
});

testCase(8, function () {
checkEval(evalText("while (true) break;"), "undefined");
});

testCase(9, function () {
checkEval(evalText("while (true) { break }"), "undefined");
});

testCase(10, function () {
var i = 0; while (i < 100) if (i++ > 9) break; checkEval(i, "11");
});

testCase(11, function () {
checkEval(evalText("for ( ;; ) break"), "undefined");
});

testCase(12, function () {
checkEval(evalText("for ( ;; ) break;"), "undefined");
});

testCase(13, function () {
checkEval(evalText("for ( ;; ) { break }"), "undefined");
});

testCase(14, function () {
var i; for (i = 0; i < 100; i++) if (i > 9) break; checkEval(i, "10");
});

;__ce.end(undefined);
