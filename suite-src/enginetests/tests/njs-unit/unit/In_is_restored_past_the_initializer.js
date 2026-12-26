/*---
description: njs unit::In_is_restored_past_the_initializer
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var b = 'a', c = {a:1}, n = 0;for (var k in b in c) { n++ } checkEval(n, "0");
});

testCase(1, function () {
var a = 0; for (; 1 in [1]; 1 in [1]) break; checkEval(a, "0");
});

testCase(2, function () {
checkThrows("SyntaxError", "var a = 0; for (a < 1 in {};;) break; a");
});

testCase(3, function () {
var s = ''; for (var p in [1,2]) {s += p}; checkEval(s, "01");
});

testCase(4, function () {
var s; for (var p in [1]) {s = typeof(p)}; checkEval(s, "string");
});

testCase(5, function () {
var s = ''; for (var p in {a:1, b:2}) {s += p}; checkEval(s, "ab");
});

testCase(6, function () {
checkThrows("SyntaxError", "for (let a, b in []);");
});

testCase(7, function () {
checkThrows("SyntaxError", "for (let a = 0 in {});");
});

testCase(8, function () {
checkThrows("SyntaxError", "for (const a = 0 in {});");
});

testCase(9, function () {
checkThrows("SyntaxError", "for (var a = 0, b in {});");
});

testCase(10, function () {
var s = ''; for (const k in {a:1, b:2}) {s += k}; checkEval(s, "ab");
});

;__ce.end(undefined);
