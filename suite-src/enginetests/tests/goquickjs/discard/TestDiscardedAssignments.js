/*---
description: go-quickjs TestDiscardedAssignments
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var x = 0; x = 5; checkEval(x, "5");
});

testCase(1, function () {
var x = 1; x += 2; checkEval(x, "3");
});

testCase(2, function () {
var x = 1; for (var i = 0; i < 3; i++) x *= 2; checkEval(x, "8");
});

testCase(3, function () {
var x = 0; x ||= 7; checkEval(x, "7");
});

testCase(4, function () {
var x = 5; x ||= 7; checkEval(x, "5");
});

testCase(5, function () {
var x = 1; x &&= 7; checkEval(x, "7");
});

testCase(6, function () {
var x = 0; x &&= 7; checkEval(x, "0");
});

testCase(7, function () {
var x = null; x ??= 7; checkEval(x, "7");
});

testCase(8, function () {
var x = 0; x ??= 7; checkEval(x, "0");
});

testCase(9, function () {
var x = 0; for (var i = 0; i < 3; i++) x ||= i; checkEval(x, "1");
});

testCase(10, function () {
var x = 0, n = 0; while (n++ < 3) x ||= n; checkEval(x, "1");
});

testCase(11, function () {
var x = 5, y = 0; (x ||= 9, y = x); checkEval(y, "5");
});

testCase(12, function () {
var a = 0, b = 0; (1 ? (a = 1) : (b = 2)); checkEval([a, b].join(), "1,0");
});

testCase(13, function () {
var a = 0, b = 0; (0 ? (a = 1) : (b = 2)); checkEval([a, b].join(), "0,2");
});

testCase(14, function () {
var x = 0; if (1) x = 3; checkEval(x, "3");
});

testCase(15, function () {
var x = 0; if (0) x = 3; checkEval(x, "0");
});

testCase(16, function () {
var x = 0, c = 1; while (c--) x = 9; checkEval(x, "9");
});

testCase(17, function () {
var x = 0; do { x = 1 } while (0); checkEval(x, "1");
});

testCase(18, function () {
var x = 0; try { x = 1 } catch (e) { x = 2 }; checkEval(x, "1");
});

testCase(19, function () {
var x = 0; try { throw 1 } catch (e) { x = 2 } finally { x += 1 }; checkEval(x, "3");
});

testCase(20, function () {
var x = 0; lbl: for (var i = 0; i < 3; i++) { if (i === 1) continue lbl; x += 10 }; checkEval(x, "20");
});

testCase(21, function () {
var a, b; ({a, b} = {a: 1, b: 2}); checkEval([a, b].join(), "1,2");
});

testCase(22, function () {
var a, b; [a, b] = [1, 2]; checkEval([a, b].join(), "1,2");
});

testCase(23, function () {
var o = {}; o.x = 1; checkEval(o.x, "1");
});

testCase(24, function () {
gg = 4; checkEval(gg, "4");
});

testCase(25, function () {
var o = {set v(x) { this.got = x }}; o.v = 3; checkEval(o.got, "3");
});

testCase(26, function () {
var x = 0; for (var i = 0; i < 3; x += i, i++); checkEval(x, "3");
});

testCase(27, function () {
var s = ""; for (var i = 0, j = 2; i < j; i++) s += i; checkEval(s, "01");
});

testCase(28, function () {
function f(a) { a = 9; return arguments[0] }; checkEval(f(1), "9");
});

testCase(29, function () {
function f(a) { a++; return arguments[0] }; checkEval(f(1), "2");
});

testCase(30, function () {
function f(a) { arguments[0] = 5; return a }; checkEval(f(1), "5");
});

;__ce.end(undefined);
