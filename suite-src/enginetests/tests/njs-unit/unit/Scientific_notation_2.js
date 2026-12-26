/*---
description: njs unit::Scientific_notation_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(0e-309, "0");
});

testCase(1, function () {
checkEval(1e309, "Infinity");
});

testCase(2, function () {
checkEval(-1e309, "-Infinity");
});

testCase(3, function () {
checkThrows("SyntaxError", "1e");
});

testCase(4, function () {
checkThrows("SyntaxError", "1.e");
});

testCase(5, function () {
checkThrows("SyntaxError", "1e+");
});

testCase(6, function () {
checkThrows("SyntaxError", "1.e-");
});

testCase(7, function () {
checkThrows("SyntaxError", "1eZ");
});

testCase(8, function () {
checkThrows("SyntaxError", ".e1");
});

testCase(9, function () {
Number.prototype.X = function(){return 123;};checkEval((1).X(), "123");
});

;__ce.end(undefined);
