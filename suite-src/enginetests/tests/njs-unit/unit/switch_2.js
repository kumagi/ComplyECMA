/*---
description: njs unit::switch_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = 'A'; function f(x) { a += x; return 0 }switch (a) {case f(1):default:case f(2): a += 'D';case f(3): a += 'T';} checkEval(a, "A123DT");
});

testCase(1, function () {
checkEval([isNaN, undefined, isFinite].map((v)=>{switch(v) { case isNaN: return 1; default: return 0;}}), "1,0,0");
});

testCase(2, function () {
checkThrows("SyntaxError", "switch (1) {case 1: ii > 1; ii => default:}");
});

testCase(3, function () {
checkThrows("SyntaxError", "switch (1) {case 1: ii > 1; var a = functin () {default:}");
});

testCase(4, function () {
checkThrows("SyntaxError", "switch (1) {default: ii > 1; ii => case 2:}");
});

testCase(5, function () {
checkThrows("SyntaxError", "switch (1) {default: ii > 1; var a = functin () {case 2:}");
});

testCase(6, function () {
checkThrows("SyntaxError", "switch (1) {case 1: ii > 1; ii => case 2:}");
});

testCase(7, function () {
checkThrows("SyntaxError", "switch (1) {case 1: ii > 1; var a = functin () {case 2:}");
});

;__ce.end(undefined);
