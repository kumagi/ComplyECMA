/*---
description: go-quickjs TestPureLeafStores
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var HELD = 4; function T(s) { this.state = s } T.prototype.mark = function () { this.state = this.state | HELD };
			var a = new T(1), b = { other: 1, state: 2 }; for (var i = 0; i < 100; i++) { a.mark(); T.prototype.mark.call(b); a.state++ }
			checkEval(a.state + "," + b.state, "205,6");
});

testCase(1, function () {
function In(v) { this.value = v } function C(a, b) { this.a = a; this.b = b }
			C.prototype.input = function () { return this.a }; C.prototype.output = function () { return this.b };
			C.prototype.execute = function () { this.output().value = this.input().value };
			var c = new C(new In(1), new In(0)), r = []; for (var i = 0; i < 100; i++) { c.a.value = i; c.execute(); r.push(c.b.value) } checkEval(r.slice(-3).join(), "97,98,99");
});

testCase(2, function () {
var log = [], P = { set x(v) { log.push(v) } }; function sx(v) { this.x = v + 1 }
			for (var i = 0; i < 70; i++) sx.call(i % 2 ? Object.create(P) : {}, i); checkEval(log.length + "," + log.slice(-2).join(), "35,68,70");
});

testCase(3, function () {
function add(v) { this.n = v * 2 } var r = []; for (var i = 0; i < 70; i++) { var o = i < 68 ? {} : Object.preventExtensions({}); add.call(o, i); r.push(o.n) }
			checkEval(r.slice(-4).join(), "132,134,,");
});

testCase(5, function () {
function put(v) { this.k = v + 0 } var f = Object.freeze({ k: 1 }); for (var i = 0; i < 70; i++) put.call(f, i); checkEval(f.k, "1");
});

testCase(6, function () {
var o = { c: 0, bump() { this.c = this.c + 1 }, get g() { return this.c }, f() { this.bump(); return this.g },
			t() { return this.bump() } };
			var r = []; for (var i = 0; i < 70; i++) r.push(o.f()); for (var i = 0; i < 70; i++) o.t(); checkEval(r.slice(-2).join() + "," + o.c, "69,70,140");
});

;__ce.end(undefined);
