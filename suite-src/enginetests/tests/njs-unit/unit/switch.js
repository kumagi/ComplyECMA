/*---
description: njs unit::switch
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "switch");
});

testCase(1, function () {
checkThrows("SyntaxError", "switch (1);");
});

testCase(2, function () {
checkThrows("SyntaxError", "switch (1) { do { } while (1) }");
});

testCase(3, function () {
checkEval(evalText("switch (1) {}"), "undefined");
});

testCase(4, function () {
checkEval(evalText("switch (1) {default:}"), "undefined");
});

testCase(5, function () {
checkEval(evalText("switch (1) {case 0:}"), "undefined");
});

testCase(6, function () {
checkEval(evalText("switch (1) {default:;}"), "undefined");
});

testCase(7, function () {
checkThrows("SyntaxError", "switch (1) {default:; default:}");
});

testCase(8, function () {
checkEval(evalText("switch (1) {case 0:;}"), "undefined");
});

testCase(9, function () {
var a = 'A'; switch (a) {case 0: a += '0';case 1: a += '1';}; checkEval(a, "A");
});

testCase(10, function () {
var a = 'A'; switch (0) {case 0: a += '0';case 1: a += '1';}; checkEval(a, "A01");
});

testCase(11, function () {
var a = 'A'; switch (0) {case 0: a += '0'; break;case 1: a += '1';}; checkEval(a, "A0");
});

testCase(12, function () {
var a = 'A'; switch (1) {case 0: a += '0';case 1: a += '1';}; checkEval(a, "A1");
});

testCase(13, function () {
var a = 'A'; switch (2) {case 0: a += '0';case 1: a += '1';default: a += 'D';}; checkEval(a, "AD");
});

testCase(14, function () {
var a = 'A'; switch (2) {case 0: a += '0';default: a += 'D';case 1: a += '1';}; checkEval(a, "AD1");
});

;__ce.end(undefined);
