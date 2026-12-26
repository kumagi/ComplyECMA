/*---
description: njs unit::Trick_flooring
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var n = -10.12345; checkEval(~~n, "-10");
});

testCase(1, function () {
var n = 10.12345; checkEval(~~n, "10");
});

testCase(2, function () {
checkEval(evalText("var x = null;"), "undefined");
});

testCase(3, function () {
checkThrows("SyntaxError", "var null;");
});

testCase(4, function () {
checkEval(typeof(null) === "object", "true");
});

testCase(5, function () {
checkThrows("SyntaxError", "import * from y");
});

testCase(6, function () {
checkThrows("SyntaxError", "import 'x' from y");
});

testCase(7, function () {
checkThrows("SyntaxError", "import {x} from y");
});

testCase(8, function () {
checkThrows("SyntaxError", "import switch from y");
});

testCase(9, function () {
checkThrows("SyntaxError", "import x from y");
});

testCase(10, function () {
checkThrows("SyntaxError", "import x from {");
});

testCase(12, function () {
checkThrows("SyntaxError", "export");
});

testCase(13, function () {
checkThrows("TypeError", function () {
Object.assign(undefined)
});
});

testCase(14, function () {
checkThrows("TypeError", function () {
Object.assign(null)
});
});

;__ce.end(undefined);
