/*---
description: go-quickjs TestPureLeaves
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var FWD = 1; function input() { return this.dir == FWD ? this.a : this.b }
			var r = []; for (var i = 0; i < 4; i++) r.push(input.call({ dir: i % 2, a: "A", b: "B" })); checkEval(r.join(), "B,A,B,A");
});

testCase(1, function () {
var HELD = 4, SUSP = 2; function held() { return (this.state & HELD) != 0 || this.state == SUSP }
			var r = []; for (const s of [0, 2, 4, 6, 1]) r.push(held.call({ state: s })); checkEval(r.join(), "false,true,true,true,false");
});

testCase(2, function () {
function dot(w) { return this.x * w.x + this.y * w.y } var v = { x: 1, y: 2 }, r = [];
			for (var i = 0; i < 3; i++) r.push(dot.call(v, { x: i, y: 10 })); checkEval(r.join(), "20,21,22");
});

testCase(3, function () {
function isNum(n) { return typeof n === "number" } checkEval([1, "1", null, undefined, 1n, {}].map(isNum).join(), "true,false,false,false,false,false");
});

testCase(4, function () {
function len(s) { return s.length + 1 } checkEval([len("abc"), len([1, 2]), len({ length: 7 })].join(), "4,3,8");
});

testCase(5, function () {
function g() { return this.x } var log = [], o = { get x() { log.push("get"); return 5 } };
			var r = []; for (var i = 0; i < 3; i++) r.push(g.call(o)); checkEval(r.join() + " " + log.join(), "5,5,5 get,get,get");
});

testCase(6, function () {
function g() { return this.x } var p = new Proxy({}, { get(t, k) { return "trap:" + String(k) } }); checkEval([g.call(p), g.call({ x: 1 })].join(), "trap:x,1");
});

testCase(7, function () {
function add(a, b) { return a + b } var o = { valueOf() { return 41 } }; checkEval([add(1, 2), add("a", 1), add(o, 1), add(1n, 2n)].join(), "3,a1,42,3");
});

testCase(8, function () {
function lt(a, b) { return a < b } checkEval([lt(1, 2), lt("b", "a"), lt("10", "9"), lt({ valueOf() { return 1 } }, 2)].join(), "true,false,true,true");
});

testCase(9, function () {
function eq(a, b) { return a == b } checkEval([eq(1, "1"), eq(null, undefined), eq(0, ""), eq({ valueOf() { return 1 } }, 1), eq(1n, 1), eq("x", "x")].join(), "true,true,true,true,true,true");
});

testCase(10, function () {
function sloppy() { return typeof this } function strict() { "use strict"; return typeof this }
			checkEval([sloppy.call(1), sloppy.call(undefined), strict.call(1), strict.call(undefined)].join(), "object,object,number,undefined");
});

testCase(11, function () {
function readTdz() { return later } var r; try { readTdz() } catch (e) { r = e.constructor.name } let later = 3; checkEval(r + " " + readTdz(), "ReferenceError 3");
});

testCase(12, function () {
checkEval((0, eval)("function readUndeclared() { return nope + 1 } try { readUndeclared() } catch (e) { e.constructor.name + \": \" + e.message }"), "ReferenceError: nope is not defined");
});

testCase(13, function () {
Object.defineProperty(globalThis, "acc", { get() { return "accessor" }, configurable: true }); function readAcc() { return acc } checkEval([readAcc(), readAcc()].join(), "accessor,accessor");
});

testCase(15, function () {
function bits(x) { return (x << 3) ^ (x >>> 1) | ~~-x } checkEval([1, -5, 2147483647, 3.7].map(bits).join(), "-1,-2147483611,-1073741817,-3");
});

testCase(16, function () {
function pick(a, b) { return a && b || "none" } checkEval([pick(1, 2), pick(0, 2), pick(1, 0), pick("", "")].join(), "2,none,none,none");
});

testCase(17, function () {
function neg(a) { return -a + !a } checkEval([neg(3), neg(0), neg("4")].join(), "-3,1,-4");
});

testCase(18, function () {
var o = { m(x) { return this.k * x } , k: 3 }; var r = 0; for (var i = 0; i < 100; i++) r += o.m(i); checkEval(r, "14850");
});

;__ce.end(undefined);
