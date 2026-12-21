/*---
description: go-quickjs TestCompoundAssignmentEvaluatesOnce
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var n = 0; var p = {toString() { n++; return "x" }}; var b = {x: 2};
		  b[p] *= 3; checkEval([b.x, n].join(","), "6,1");
});

testCase(1, function () {
var n = 0; var p = {toString() { n++; return "x" }}; var b = {x: 2};
		  b[p] ??= 9; checkEval([b.x, n].join(","), "2,1");
});

testCase(2, function () {
var n = 0; var p = {toString() { n++; return "y" }}; var b = {};
		  b[p] ??= 9; checkEval([b.y, n].join(","), "9,1");
});

testCase(3, function () {
var n = 0; var o = {};
		  Object.defineProperty(o, "x", {get() { n++; return 1 }, set(v) {}});
		  o.x += 1; checkEval(String(n), "1");
});

testCase(4, function () {
var n = 0; function f() { n++; return {x: 1} } f().x += 1; checkEval(String(n), "1");
});

testCase(5, function () {
var o = {a: 2}; o.a += 3; checkEval(String(o.a), "5");
});

testCase(6, function () {
var o = {a: 2}; o.a ||= 9; checkEval(String(o.a), "2");
});

testCase(7, function () {
var o = {a: 0}; o.a ||= 9; checkEval(String(o.a), "9");
});

testCase(8, function () {
var o = {a: null}; o.a ??= 9; checkEval(String(o.a), "9");
});

testCase(9, function () {
var o = {a: 1}; checkEval(String(o.a ||= 2), "1");
});

testCase(10, function () {
var o = {a: null}; checkEval(String(o.a ??= 2), "2");
});

testCase(11, function () {
var a = [1, 2]; a[0] += 5; checkEval(a.join(","), "6,2");
});

testCase(12, function () {
class C { #v = 1; bump() { this.#v += 2; return this.#v } }
		  checkEval(String(new C().bump()), "3");
});

testCase(13, function () {
class C { #v = 0; f() { this.#v ||= 5; return this.#v } }
		  checkEval(String(new C().f()), "5");
});

testCase(14, function () {
var x = 1; x += 2; checkEval(String(x), "3");
});

testCase(15, function () {
var x = 0; x ||= 7; checkEval(String(x), "7");
});

testCase(16, function () {
var x = 1; x &&= 7; checkEval(String(x), "7");
});

testCase(17, function () {
var x; x ??= 7; checkEval(String(x), "7");
});

;__ce.end(undefined);
