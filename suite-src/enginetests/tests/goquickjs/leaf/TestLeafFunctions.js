/*---
description: go-quickjs TestLeafFunctions
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function C(){ this.x = 1 } C.prototype.get = function () { return this.x };
			var o = new C, s = 0; for (var i = 0; i < 5; i++) s += o.get();
			var p = Object.create({ get x() { return 40 } }); for (var i = 0; i < 5; i++) s += C.prototype.get.call(p); checkEval(s, "205");
});

testCase(1, function () {
var P = { get x() { return 7 } }; function g() { return this.x }; var a = Object.create(P), r = [];
			for (var i = 0; i < 4; i++) r.push(g.call(a)); checkEval(r.join(), "7,7,7,7");
});

testCase(2, function () {
function L() { return this.v.length } var r = [];
			for (const v of [[1,2,3], "abcd", {length: 9}, new Uint8Array(5), "", []]) r.push(L.call({v})); checkEval(r.join(), "3,4,9,5,0,0");
});

testCase(3, function () {
function I(k) { return this.e[k] } Array.prototype[1] = "proto"; var o = {e: [10,,30]}, r = [];
			for (const k of [0, 1, 2, 3, -1, 0.5, "2", 1]) r.push(I.call(o, k)); delete Array.prototype[1]; checkEval(r.join(), "10,proto,30,,,,30,proto");
});

testCase(4, function () {
function I(k) { return this.e[k] } function A() { return arguments } var o = {e: A(5, 6)}; checkEval(I.call(o, 0) + "," + I.call(o, 1) + "," + I.call(o), "5,6,undefined");
});

testCase(5, function () {
function g() { return this.x } var px = new Proxy({x: 1}, { get(t, k) { return "trap:" + String(k) } }); checkEval(g.call({x: 2}) + " " + g.call(px) + " " + g.call(px), "2 trap:x trap:x");
});

testCase(6, function () {
function S(a, b) { this.a = a; this.b = b } var log = [];
			for (var i = 0; i < 4; i++) new S(i, i);
			Object.defineProperty(S.prototype, "b", { set(v) { log.push("set " + v) }, configurable: true });
			var s = new S(1, 2); checkEval(log.join() + " " + Object.keys(s).join(), "set 2 a");
});

testCase(7, function () {
function S(a) { this.q = a } for (var i = 0; i < 4; i++) new S(i);
			Object.defineProperty(Object.prototype, "q", { set(v) { this.seen = v }, configurable: true });
			var s = new S(5); delete Object.prototype.q; checkEval(JSON.stringify(s), "{\"seen\":5}");
});

testCase(8, function () {
function S(a) { this.r = a } for (var i = 0; i < 4; i++) new S(i);
			Object.defineProperty(S.prototype, "r", { value: 0, writable: false });
			var s = new S(5); checkEval(Object.keys(s).length + " " + s.r, "0 0");
});

testCase(9, function () {
checkEval((0, eval)("\"use strict\"; function S(a) { this.r = a } for (var i = 0; i < 4; i++) new S(i);\n\t\t\tObject.defineProperty(S.prototype, \"r\", { value: 0, writable: false });\n\t\t\ttry { new S(5); \"no error\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(10, function () {
function init(a, b) { this.a = a; this.b = b } var o = {}; for (var i = 0; i < 4; i++) init.call(o, i, i * 2);
			Object.freeze(o); init.call(o, 9, 9); checkEval(o.a + "," + o.b, "3,6");
});

testCase(11, function () {
checkEval((0, eval)("\"use strict\"; function init(a) { this.a = a } var o = {}; for (var i = 0; i < 4; i++) init.call(o, i);\n\t\t\tObject.freeze(o); try { init.call(o, 9); \"no error\" } catch (e) { e.constructor.name + \" \" + o.a }"), "TypeError 3");
});

testCase(12, function () {
function init(a) { this.n = a } var objs = [{}, {}, {}, {}]; objs.forEach((o, i) => init.call(o, i));
			var x = Object.preventExtensions({}); init.call(x, 1); checkEval("n" in x, "false");
});

testCase(13, function () {
function S(a, b) { this.a = a; this.b = b } for (var i = 0; i < 4; i++) new S(1, 2);
			var s = new S(7); checkEval(JSON.stringify(s) + " " + ("b" in s), "{\"a\":7} true");
});

testCase(14, function () {
function G(a, b) { this.x = a; this.x = b } for (var i = 0; i < 4; i++) new G(1, 2); var g = new G(3, 4); checkEval(JSON.stringify(g), "{\"x\":4}");
});

testCase(15, function () {
class A { z = 1; constructor(a) { this.a = a } } for (var i = 0; i < 4; i++) new A(i); checkEval(Object.keys(new A(5)).join() + " " + new A(6).a, "z,a 6");
});

testCase(16, function () {
class B { constructor(a, b) { this.a = a; this.b = b } } class D extends B { constructor() { super(1, 2); this.c = 3 } }
			for (var i = 0; i < 4; i++) new D; checkEval(JSON.stringify(new D), "{\"a\":1,\"b\":2,\"c\":3}");
});

testCase(17, function () {
function S(a) { this.a = a } var r = []; for (var i = 0; i < 4; i++) r.push(new S(i).a); r.push(typeof S(1), globalThis.a); checkEval(r.join(), "0,1,2,3,undefined,1");
});

testCase(19, function () {
class C { constructor(){ this.e = [1, 2] } get size() { return this.e.length } } var c = new C, n = 0;
			for (var i = 0; i < 4; i++) n += c.size; checkEval(n, "8");
});

;__ce.end(undefined);
