/*---
description: go-quickjs TestDestructuringUsesIterator
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var [a] = new Set([1,2]); checkEval(String(a), "1");
});

testCase(1, function () {
var [a, b] = "xy"; checkEval(a + b, "xy");
});

testCase(2, function () {
function* g() { yield 1; yield 2; } var [a, b] = g(); checkEval(a + "," + b, "1,2");
});

testCase(3, function () {
var [a, ...r] = new Set([1,2,3]); checkEval(a + "|" + r.join(","), "1|2,3");
});

testCase(4, function () {
var [a] = new Map([[1,2]]); checkEval(JSON.stringify(a), "[1,2]");
});

testCase(5, function () {
var [a, b] = [1, 2]; checkEval(a + "," + b, "1,2");
});

testCase(6, function () {
var [, b] = [1, 2]; checkEval(String(b), "2");
});

testCase(7, function () {
var [a = 5] = []; checkEval(String(a), "5");
});

testCase(8, function () {
function f([a, b]) { return a + b; } checkEval(String(f(new Set([1, 2]))), "3");
});

testCase(9, function () {
function* nat() { let i = 0; while (true) yield i++; }
		  var [a, b, c] = nat(); checkEval(a + "," + b + "," + c, "0,1,2");
});

;__ce.end(undefined);
