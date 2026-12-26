/*---
description: njs unit::The_three_for_in_target_routes_each_observed_over_two_iterat_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "for (var x = x in [1,2]; ; ) {break};");
});

testCase(1, function () {
checkThrows("SyntaxError", "for (x = x in [1,2]; ; ) {break};");
});

testCase(2, function () {
for (var x = (x in [1,2]); ; ) {break}; checkEval(x, "false");
});

testCase(3, function () {
var x; for (x = (x in [1,2]); ; ) {break}; checkEval(x, "false");
});

testCase(4, function () {
checkThrows("SyntaxError", "for (++a in {}; ; ) {break}");
});

testCase(5, function () {
var a, b, c, d = 1; for (a + b, c = d; ; ){break}; checkEval(c, "1");
});

testCase(6, function () {
checkThrows("SyntaxError", "var x = 1, y, z = 'a', u = {a:1};for (var a = x, y = z in u; ; ) {break}; y");
});

testCase(7, function () {
var x = 1, y, z = 'a', u = {a:1};for (var a = x, y= (z in u) ; ; ) {break}; checkEval(y, "true");
});

testCase(8, function () {
var a = 0; for (++a; ; ) {break}; checkEval(a, "1");
});

testCase(9, function () {
var a = 0; for (a++; ; ) {break}; checkEval(a, "1");
});

testCase(10, function () {
var a = 0; for (+a; ; ) {break}; checkEval(a, "0");
});

testCase(11, function () {
checkThrows("SyntaxError", "for (in + j;;) {}");
});

testCase(12, function () {
checkEval(evalText("for (var x = [1 in {}];;) break;"), "undefined");
});

testCase(13, function () {
checkEval(evalText("for (var x = true ? 1 in {} : 0;;) break;"), "undefined");
});

;__ce.end(undefined);
