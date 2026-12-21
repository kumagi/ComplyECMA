/*---
description: go-quickjs TestFunctionLength
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function f() {} checkEval(String(f.length), "0");
});

testCase(1, function () {
function f(a, b) {} checkEval(String(f.length), "2");
});

testCase(2, function () {
function f(a, b,) {} checkEval(String(f.length), "2");
});

testCase(3, function () {
function f(a, b = 1) {} checkEval(String(f.length), "1");
});

testCase(4, function () {
function f(a, b = 1,) {} checkEval(String(f.length), "1");
});

testCase(5, function () {
function f(a = 1, b) {} checkEval(String(f.length), "0");
});

testCase(6, function () {
function f(a, ...r) {} checkEval(String(f.length), "1");
});

testCase(7, function () {
function f(...r) {} checkEval(String(f.length), "0");
});

testCase(8, function () {
function f([a], {b}) {} checkEval(String(f.length), "2");
});

testCase(9, function () {
checkEval(({m(a, b = 1) {}}).m.length + "", "1");
});

testCase(10, function () {
class C { m(a, b = 1) {} } checkEval(String(C.prototype.m.length), "1");
});

testCase(11, function () {
checkEval(((a, b = 1) => {}).length + "", "1");
});

testCase(12, function () {
checkEval((function* (a, b = 1) {}).length + "", "1");
});

testCase(13, function () {
checkEval((async function (a, b = 1) {}).length + "", "1");
});

testCase(14, function () {
class C { constructor(a, b = 1) {} } checkEval(String(C.length), "1");
});

testCase(15, function () {
function f(a) {} var d = Object.getOwnPropertyDescriptor(f, "length");
		  checkEval([d.writable, d.enumerable, d.configurable].join(","), "false,false,true");
});

;__ce.end(undefined);
