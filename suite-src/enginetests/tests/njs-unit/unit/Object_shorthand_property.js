/*---
description: njs unit::Object_shorthand_property
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("ReferenceError", function () {
var a = 1, b = 2; ({a,b,c})
});
});

testCase(1, function () {
checkThrows("SyntaxError", "({1})");
});

testCase(2, function () {
checkThrows("SyntaxError", "({default})");
});

testCase(3, function () {
checkThrows("SyntaxError", "({var})");
});

testCase(4, function () {
checkThrows("SyntaxError", "({this})");
});

testCase(5, function () {
checkEval(typeof ({Number}).Number, "function");
});

testCase(6, function () {
checkEval(typeof ({eval}).eval, "function");
});

testCase(7, function () {
checkEval(typeof ({Math}).Math.sin, "function");
});

testCase(8, function () {
checkEval(delete null, "true");
});

testCase(11, function () {
checkEval(delete this !== true, "false");
});

testCase(12, function () {
checkThrows("TypeError", function () {
undefined[Symbol()]
});
});

;__ce.end(undefined);
