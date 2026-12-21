/*---
description: go-quickjs TestGenerators
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function* g() { yield 1; yield 2; } checkEval([...g()].join(","), "1,2");
});

testCase(1, function () {
function* g() { yield 1; return 9; } const it = g(); checkEval(it.next().value + "," + it.next().value, "1,9");
});

testCase(2, function () {
function* g() { yield 1; } const it = g(); it.next(); checkEval(it.next().done, "true");
});

testCase(3, function () {
function* g() { yield 1; } let s = ""; for (const v of g()) s += v; checkEval(s, "1");
});

testCase(4, function () {
function* g() {} checkEval(g().next().done, "true");
});

testCase(5, function () {
function* g() { const x = yield 1; yield x * 2; } const it = g(); it.next(); checkEval(it.next(5).value, "10");
});

testCase(6, function () {
function* g() { let t = 0; for (let i = 0; i < 3; i++) t += yield i; return t; }
		  const it = g(); it.next(); it.next(1); it.next(2); checkEval(it.next(3).value, "6");
});

testCase(7, function () {
function* g() { yield 1; } const it = g(); checkEval(it[Symbol.iterator]() === it, "true");
});

;__ce.end(undefined);
