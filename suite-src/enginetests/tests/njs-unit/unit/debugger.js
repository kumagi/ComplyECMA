/*---
description: njs unit::debugger
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(evalText("debugger"), "undefined");
});

testCase(1, function () {
checkEval(evalText("debugger;"), "undefined");
});

testCase(2, function () {
checkEval(evalText("while (false) debugger;"), "undefined");
});

testCase(3, function () {
checkThrows("SyntaxError", "1 + debugger");
});

testCase(4, function () {
checkThrows("SyntaxError", "debugger + 1");
});

testCase(5, function () {
checkEval(Math === Math, "true");
});

testCase(6, function () {
this.Math = 1; checkEval(Math, "1");
});

testCase(7, function () {
checkEval(JSON, "[object JSON]");
});

testCase(8, function () {
checkEval(JSON === JSON, "true");
});

testCase(9, function () {
this.JSON = 1; checkEval(JSON, "1");
});

testCase(10, function () {
checkThrows("ReferenceError", function () {
delete this.JSON; JSON
});
});

;__ce.end(undefined);
