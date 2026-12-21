/*---
description: go-quickjs TestPureLeafCalls
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function Coll() { this.elms = [1, 2, 3] } Coll.prototype.size = function () { return this.elms.length };
			Coll.prototype.at = function (i) { return this.elms[i] };
			function Plan() { this.v = new Coll() } Plan.prototype.size = function () { return this.v.size() };
			Plan.prototype.at = function (i) { return this.v.at(i) }; Plan.prototype.last = function () { return this.at(this.size() - 1) };
			var p = new Plan(), r = []; for (var i = 0; i < 4; i++) r.push(p.size(), p.at(i), p.last()); checkEval(r.join(), "3,1,3,3,2,3,3,3,3,3,,3");
});

testCase(1, function () {
var log = []; var o = { n: 0, bump() { this.n++; log.push(this.n); return this.n }, twice() { return this.bump() + this.bump() } };
			var r = []; for (var i = 0; i < 3; i++) r.push(o.twice()); checkEval(r.join() + " " + log.join(), "3,7,11 1,2,3,4,5,6");
});

testCase(2, function () {
function mag(v) { return Math.sqrt(v.x * v.x + v.y * v.y) } var r = []; for (var i = 0; i < 3; i++) r.push(mag({ x: 3 * i, y: 4 * i }));
			r.push(Math.sqrt({ valueOf() { return 9 } })); function sq(v) { return Math.sqrt(v) } r.push(sq({ valueOf() { r.push("v"); return 16 } })); checkEval(r.join(), "0,5,10,3,v,4");
});

testCase(3, function () {
function down(n) { return n == 0 ? 0 : 1 + down(n - 1) } checkEval([down(3), down(20), down(100)].join(), "3,20,100");
});

testCase(4, function () {
function cap(s) { return s.toUpperCase() } checkEval([cap("ab"), cap("x")].join(), "AB,X");
});

testCase(5, function () {
var o = { get m() { log.push("getm"); return function () { return 1 } }, call() { return this.m() } }, log = [];
			checkEval([o.call(), o.call()].join() + " " + log.join(), "1,1 getm,getm");
});

testCase(6, function () {
function add(a, b) { return a + b } function sum3(a, b, c) { return add(add(a, b), c) } var o = { valueOf() { return 10 } };
			checkEval([sum3(1, 2, 3), sum3(1, o, 2), sum3("a", 1, 2)].join(), "6,13,a12");
});

;__ce.end(undefined);
