/*---
description: go-quickjs TestTryFinally
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
let x = 0; try { x = 1; } finally { x = 2; } checkEval(x, "2");
});

testCase(1, function () {
checkEval((0, eval)("try { 1 } finally { 2 }"), "1");
});

testCase(2, function () {
checkEval((0, eval)("1; try { } finally { 2 }"), "undefined");
});

testCase(3, function () {
let x = 0; try { throw 1 } catch (e) { x = e } finally { x += 10 } checkEval(x, "11");
});

testCase(4, function () {
var log = ""; function f() { try { return "r"; } finally { log = "f"; } } checkEval(f() + log, "rf");
});

testCase(5, function () {
function f() { try { return 1; } finally { } } checkEval(f(), "1");
});

testCase(6, function () {
var log = ""; for (;;) { try { break } finally { log = "f" } } checkEval(log, "f");
});

testCase(7, function () {
var n = 0; for (let i = 0; i < 3; i++) { try { continue } finally { n++ } } checkEval(n, "3");
});

;__ce.end(undefined);
