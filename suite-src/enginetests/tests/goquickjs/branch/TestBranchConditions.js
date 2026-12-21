/*---
description: go-quickjs TestBranchConditions
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var log = []; function f(v) { log.push(v); return v }
			if (f(0) && f(1)) log.push("then"); if (f(1) && f(0)) log.push("then"); if (f(1) && f(2)) log.push("then");
			if (f(0) || f(0)) log.push("or"); if (f(0) || f(3)) log.push("or"); if (!f(0) || f(9)) log.push("not"); checkEval(log.join(), "0,1,0,1,2,then,0,0,0,3,or,0,not");
});

testCase(1, function () {
var log = []; function f(v) { log.push(v); return v }
			if (!(f(1) && f(0)) && !(f(0) || f(0))) log.push("x"); if (f(1) && !f(2) || f(3) && !(!f(4))) log.push("y"); checkEval(log.join(), "1,0,0,0,x,1,2,3,4,y");
});

testCase(2, function () {
var r = []; for (const [a, b] of [[1, 2], [2, 1], [NaN, 1], [1, NaN], [1, 1]]) {
			r.push([a < b, !(a < b), a >= b, !(a >= b), a <= b && !(a > b), !(a == b), !(a !== b)].map(Number).join(""));
			if (!(a < b)) r.push("!lt"); if (!(a <= b) || a != a) r.push("!le") } checkEval(r.join(), "1001110,0110010,!lt,!le,0101010,!lt,!le,0101010,!lt,!le,0110101,!lt");
});

testCase(3, function () {
var i = 0, r = []; while (true) { if (i++ > 4) break; if (i % 2 == 0) continue; r.push(i) } checkEval(r.join() + " " + i, "1,3,5 6");
});

testCase(4, function () {
var r = []; for (var i = 0; i < 10; i++) { if (!(i < 8)) break; if (i === 2 || i === 5) continue; r.push(i) } checkEval(r.join(), "0,1,3,4,6,7");
});

testCase(5, function () {
var x = 0; do { x++ } while (x != 5 && x < 9); var y = 0; do { y++; if (y < 3) continue; } while (false); checkEval(x + " " + y, "5 1");
});

testCase(6, function () {
var n = NaN, c = 0; do { c++ } while (n < 1); while (!(n >= 1)) { if (++c > 3) break } checkEval(c, "4");
});

testCase(7, function () {
var r = []; outer: for (var i = 0; i < 4; i++) { for (var j = 0; j < 4; j++) { if (j > i) continue outer; if (i + j > 4) break outer; r.push("" + i + j) } } checkEval(r.join(), "00,10,11,20,21,22,30,31");
});

testCase(8, function () {
var r = []; lbl: { if (r.length === 0) break lbl; r.push("no") } r.push("yes"); checkEval(r.join(), "yes");
});

testCase(9, function () {
var r = []; for (var i = 0; i < 3; i++) { try { if (i == 1) break; r.push("t" + i) } finally { r.push("f" + i) } } checkEval(r.join(), "t0,f0,f1");
});

testCase(10, function () {
var r = []; for (var i = 0; i < 3; i++) { try { if (i == 1) continue; r.push("t" + i) } catch (e) {} } try { throw 1 } catch (e) { r.push("caught") } checkEval(r.join(), "t0,t2,caught");
});

testCase(11, function () {
var closed = 0, it = { [Symbol.iterator]() { var k = 0; return { next() { return { value: k++, done: k > 9 } }, return() { closed++; return {} } } } };
			var r = []; for (var v of it) { if (v > 2) break; r.push(v) } checkEval(r.join() + " closed " + closed, "0,1,2 closed 1");
});

testCase(12, function () {
var fs = []; for (let i = 0; i < 5; i++) { if (i == 2) continue; if (!(i < 4)) break; fs.push(() => i) } checkEval(fs.map(f => f()).join(), "0,1,3");
});

testCase(13, function () {
var r = []; while (false) r.push("never"); while (0) r.push("never"); for (; false;) r.push("never"); if (false) r.push("no"); else r.push("else");
			if (1) r.push("one"); if (!0) r.push("not0"); if (!NaN) r.push("notNaN"); do r.push("once"); while (0); checkEval(r.join(), "else,one,not0,notNaN,once");
});

testCase(14, function () {
var o = { valueOf() { r.push("v"); return 1 } }, r = []; if (!(o < 2)) r.push("x"); while (o > 2 || o == 5) r.push("y"); checkEval(r.join(), "v,v,v");
});

testCase(15, function () {
var x = 3; checkEval((x > 2 && !(x > 5) ? "mid" : "out") + " " + (!x ? 1 : 2) + " " + (x || 0 ? "t" : "f"), "mid 2 t");
});

testCase(16, function () {
var r = []; switch (1) { case 1: if (r.length == 0) break; r.push("no") } r.push("after"); checkEval(r.join(), "after");
});

testCase(17, function () {
function g(a) { for (var i = 0; ; i++) { if (a[i] === undefined) break } return i } checkEval(g([1, 2, 3]), "3");
});

;__ce.end(undefined);
