/*---
description: njs unit::do_while
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "do { break } if (false)");
});

testCase(1, function () {
checkThrows("SyntaxError", "for (null in undefined);");
});

testCase(2, function () {
checkThrows("SyntaxError", "for ((null) in undefined);");
});

testCase(3, function () {
checkThrows("SyntaxError", "for (1 in {});");
});

testCase(4, function () {
checkThrows("SyntaxError", "for (this in {});");
});

testCase(5, function () {
checkThrows("SyntaxError", "for (function(){} in x);");
});

testCase(6, function () {
checkThrows("SyntaxError", "for ((a = 1) in {});");
});

testCase(7, function () {
checkThrows("SyntaxError", "for ((x => x) in {});");
});

testCase(9, function () {
var d = {}; for (d.a in {x:1}); checkEval(d.a, "x");
});

testCase(10, function () {
var d = {}; for ((d.a) in {x:1}); checkEval(d.a, "x");
});

testCase(11, function () {
checkThrows("SyntaxError", "for (var a, b in []);");
});

;__ce.end(undefined);
