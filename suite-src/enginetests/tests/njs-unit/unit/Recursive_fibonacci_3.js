/*---
description: njs unit::Recursive_fibonacci_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = (function(a) { return a + 1 })(2); checkEval(a, "3");
});

testCase(1, function () {
var a = (function(a) { return a + 1 }(2)); checkEval(a, "3");
});

testCase(2, function () {
var a = +function(a) { return a + 1 }(2); checkEval(a, "3");
});

testCase(3, function () {
var a = -function(a) { return a + 1 }(2); checkEval(a, "-3");
});

testCase(4, function () {
var a = !function(a) { return a + 1 }(2); checkEval(a, "false");
});

testCase(5, function () {
var a = ~function(a) { return a + 1 }(2); checkEval(a, "-4");
});

testCase(6, function () {
var a = void function(a) { return a + 1 }(2); checkEval(a, "undefined");
});

testCase(7, function () {
var a = true && function(a) { return a + 1 }(2); checkEval(a, "3");
});

testCase(8, function () {
var a; a = 0, function(a) { return a + 1 }(2); checkEval(a, "0");
});

testCase(9, function () {
var a = (0, function(a) { return a + 1 }(2)); checkEval(a, "3");
});

testCase(10, function () {
checkThrows("SyntaxError", "var a = 0, function(a) { return a + 1 }(2); a");
});

testCase(11, function () {
checkThrows("ReferenceError", function () {
var a = +function f(a) { return a + 1 }(2);var b = f(5); a
});
});

testCase(12, function () {
var o = { f: function(a) { return a * 2 } }; checkEval(o.f(5), "10");
});

testCase(13, function () {
var o = {}; o.f = function(a) { return a * 2 }; checkEval(o.f(5), "10");
});

testCase(14, function () {
var o = { x: 1, f: function() { return this.x } }; checkEval(o.f(), "1");
});

;__ce.end(undefined);
