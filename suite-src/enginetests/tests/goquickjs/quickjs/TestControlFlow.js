/*---
description: go-quickjs TestControlFlow
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("if (true) 1; else 2;"), "1");
});

testCase(1, function () {
checkEval((0, eval)("if (false) 1; else 2;"), "2");
});

testCase(2, function () {
let t = 0; for (let i = 0; i < 5; i++) t += i; checkEval(t, "10");
});

testCase(3, function () {
let t = 0; let i = 0; while (i < 5) { t += i; i++; } checkEval(t, "10");
});

testCase(4, function () {
let t = 0; let i = 0; do { t += i; i++; } while (i < 5); checkEval(t, "10");
});

testCase(5, function () {
let t = 0; for (let i = 0; i < 10; i++) { if (i > 4) break; t += i; } checkEval(t, "10");
});

testCase(6, function () {
let t = 0; for (let i = 0; i < 5; i++) { if (i === 2) continue; t += i; } checkEval(t, "8");
});

testCase(7, function () {
let r = 'x'; switch (2) { case 1: r = 'a'; break; case 2: r = 'b'; break; } checkEval(r, "b");
});

testCase(8, function () {
let r = 'x'; switch (9) { case 1: r = 'a'; break; default: r = 'd'; } checkEval(r, "d");
});

;__ce.end(undefined);
