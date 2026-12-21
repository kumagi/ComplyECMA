/*---
description: go-quickjs TestHoistedVarsStartUndefined
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function dirty() { var a = {}, b = 7, c = "x", d = [1]; return a + b + c + d } function f() { var r = [typeof v, typeof w]; var v = 1; if (false) { var w = 2 } return r.join() } dirty(); checkEval(f(), "undefined,undefined");
});

testCase(1, function () {
function g(n) { var x; var r = typeof x + (x === undefined); x = n; return n ? r + "," + g(n - 1) : r } checkEval(g(3), "undefinedtrue,undefinedtrue,undefinedtrue,undefinedtrue");
});

testCase(2, function () {
var o = { m() { var y; return y }, get p() { var z; return z } }; checkEval([o.m(), o.p].join("|") + (o.m() === undefined), "|true");
});

testCase(3, function () {
class C { constructor() { var q; this.q = q } meth() { var s; return s } } var c = new C; checkEval(String(c.q) + String(c.meth()), "undefinedundefined");
});

testCase(4, function () {
var arrow = () => { var a1; return a1 }; checkEval(String(arrow()), "undefined");
});

testCase(5, function () {
function* gen() { var gv; yield gv; gv = 1; yield gv } checkEval([...gen()].join(), ",1");
});

testCase(6, function () {
async function af() { var av; return av } var res; af().then(v => res = v); checkEval(String(res), "undefined");
});

testCase(7, function () {
function p(a, b = 2) { var a; var c; return [a, b, c].join() } checkEval(p(1), "1,2,");
});

testCase(8, function () {
function arg(x) { var x; return x } checkEval(String(arg(5)), "5");
});

testCase(9, function () {
function loop() { var out = []; for (var i = 0; i < 3; i++) { var t; out.push(t); t = i } return out.join() } checkEval(loop(), ",0,1");
});

testCase(10, function () {
function outer() { function inner() { var iv; return iv } return [inner(), inner()].join() } checkEval(outer(), ",");
});

testCase(11, function () {
"use strict"; function st() { var sv; return sv } checkEval(String(st()), "undefined");
});

testCase(12, function () {
function tco(n) { "use strict"; var acc; if (n == 0) return String(acc); return tco(n - 1) } checkEval(tco(50), "undefined");
});

testCase(13, function () {
function wd() { var x = 1; with ({}) { var y } return [x, y].join() } checkEval(wd(), "1,");
});

testCase(14, function () {
function ev() { var e1; return eval("e1") } checkEval(String(ev()), "undefined");
});

;__ce.end(undefined);
