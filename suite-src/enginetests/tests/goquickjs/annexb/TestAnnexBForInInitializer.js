/*---
description: go-quickjs TestAnnexBForInInitializer
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var log = []; for (var a = (log.push("init"), 0) in (log.push("obj"), {k: 1})) log.push(a); checkEval(log.join() + " " + a, "init,obj,k k");
});

testCase(1, function () {
for (var b = 7 in {}) ; checkEval(b, "7");
});

testCase(2, function () {
var errs = [];
		for (var src of ["for (a = 0 in {}) ;", "'use strict'; for (var a = 0 in {}) ;", "for (let a = 0 in {}) ;",
			"for (var [a] = 0 in {}) ;", "for (var a = 0 of []) ;"]) {
			try { new Function(src); errs.push("ok") } catch (e) { errs.push(e.constructor.name) }
		}
		checkEval(errs.join(), "SyntaxError,SyntaxError,SyntaxError,SyntaxError,SyntaxError");
});

testCase(3, function () {
with ({}) { for (var c = 1 in {}) ; } checkEval(c, "1");
});

testCase(4, function () {
checkEval(new Function("with ({}) { for (var c = 2 in {}) ; } return c")(), "2");
});

testCase(5, function () {
function g() { eval("for (var c = 3 in {}) ;"); return c } checkEval(g(), "3");
});

testCase(6, function () {
function g() { eval("for (var c = 3 in {k: 1}) ;"); return c } checkEval(g(), "k");
});

testCase(7, function () {
function g() { var c; with ({c: 0}) { for (var c = 4 in {k: 1}) ; } return c } checkEval(String(g()), "undefined");
});

testCase(8, function () {
var o = {d: 0}; with (o) { for (var d = (delete o.d, 5) in {}) ; } checkEval(o.d + " " + typeof d, "5 undefined");
});

testCase(9, function () {
var p = {e: 0}; with (p) { for (var e = 6 in {k: 1, l: 1}) delete p.e; } checkEval(p.e + " " + e, "undefined l");
});

;__ce.end(undefined);
