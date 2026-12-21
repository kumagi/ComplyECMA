/*---
description: go-quickjs TestSloppyThisCoercion
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function f() { return this === globalThis; } checkEval(String(f()), "true");
});

testCase(1, function () {
function f() { this.x = 1; return this.x; } checkEval(String(f()), "1");
});

testCase(2, function () {
function f() { return (() => this === globalThis)(); } checkEval(String(f()), "true");
});

testCase(3, function () {
function f() { return eval("this === globalThis"); } checkEval(String(f()), "true");
});

testCase(4, function () {
function f(a = this) { return a === globalThis; } checkEval(String(f()), "true");
});

testCase(5, function () {
function f() { return typeof this; } checkEval(String(f.call(5)), "object");
});

testCase(6, function () {
function f() { return this.valueOf(); } checkEval(String(f.call(5)), "5");
});

testCase(7, function () {
function f() { "use strict"; return this; } checkEval(String(f()), "undefined");
});

testCase(8, function () {
function f() { "use strict"; return typeof this; } checkEval(String(f.call(5)), "number");
});

testCase(9, function () {
var o = {m() { return this === o; }}; checkEval(String(o.m()), "true");
});

testCase(10, function () {
function f() {} checkEval(String(new f() instanceof f), "true");
});

;__ce.end(undefined);
