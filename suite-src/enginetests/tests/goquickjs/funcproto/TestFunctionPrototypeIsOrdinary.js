/*---
description: go-quickjs TestFunctionPrototypeIsOrdinary
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function f() {}; checkEval(typeof f.prototype, "object");
});

testCase(1, function () {
function f() {}; checkEval(f.prototype.constructor === f, "true");
});

testCase(2, function () {
function f() {}; checkEval(Object.getPrototypeOf(f.prototype) === Object.prototype, "true");
});

testCase(3, function () {
function f() {}; checkEval(f.prototype === f.prototype, "true");
});

testCase(4, function () {
function f() {}; var p = f.prototype; p.x = 1; checkEval(f.prototype.x, "1");
});

testCase(5, function () {
function f() {}; function g() {}; checkEval(f.prototype === g.prototype, "false");
});

testCase(6, function () {
function f() {}
		  var d = Object.getOwnPropertyDescriptor(f, "prototype");
		  checkEval([d.writable, d.enumerable, d.configurable].join(), "true,false,false");
});

testCase(7, function () {
function f() {}; checkEval(f.hasOwnProperty("prototype"), "true");
});

testCase(8, function () {
function f() {}; checkEval("prototype" in f, "true");
});

testCase(9, function () {
function f() {}; checkEval(Object.keys(f).length, "0");
});

testCase(10, function () {
function f() {}; var seen = []; for (var k in f) seen.push(k); checkEval(seen.length, "0");
});

testCase(11, function () {
function f() {}; checkEval(Object.getPrototypeOf(new f()) === f.prototype, "true");
});

testCase(12, function () {
function f() {}; checkEval(new f() instanceof f, "true");
});

testCase(13, function () {
function f() {}; f.prototype.m = function () { return 7 }; checkEval(new f().m(), "7");
});

testCase(14, function () {
function f() {}; var p = {}; f.prototype = p
		  checkEval(Object.getPrototypeOf(new f()) === p, "true");
});

testCase(15, function () {
checkEval(String((() => {}).prototype), "undefined");
});

testCase(16, function () {
checkEval(String(({m() {}}).m.prototype), "undefined");
});

testCase(17, function () {
checkEval(String(Object.getOwnPropertyDescriptor({m() {}}.m, "prototype")), "undefined");
});

testCase(18, function () {
var d = Object.getOwnPropertyDescriptor({get g() { return 1 }}, "g")
		  checkEval(String(d.get.prototype), "undefined");
});

testCase(19, function () {
function* g() {}; checkEval(typeof g.prototype, "object");
});

testCase(20, function () {
function* g() {}; checkEval(Object.getOwnPropertyDescriptor(g, "prototype").configurable, "false");
});

testCase(21, function () {
async function a() {}; checkEval(String(a.prototype), "undefined");
});

testCase(22, function () {
class C {}; checkEval(Object.getOwnPropertyDescriptor(C, "prototype").writable, "false");
});

testCase(23, function () {
class C {}; checkEval(C.prototype.constructor === C, "true");
});

;__ce.end(undefined);
