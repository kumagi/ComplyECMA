/*---
description: go-quickjs TestPureLeafPushPop
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function C() { this.elms = [] } C.prototype.add = function (x) { this.elms.push(x) }; C.prototype.removeFirst = function () { return this.elms.pop() };
			var c = new C(), r = []; for (var i = 0; i < 100; i++) c.add(i); for (var i = 0; i < 3; i++) r.push(c.removeFirst()); checkEval(r.join() + " " + c.elms.length, "99,98,97 97");
});

testCase(1, function () {
function add(a, x) { a.push(x) } function rem(a) { return a.pop() } var r = "";
			for (var i = 0; i < 80; i++) add([], i); var f = Object.freeze([1]), s = Object.seal([1]);
			try { add(f, 2) } catch (e) { r += e.constructor.name + "," } try { add(s, 2) } catch (e) { r += e.constructor.name + "," }
			try { rem(f) } catch (e) { r += e.constructor.name + "," } try { rem(s) } catch (e) { r += e.constructor.name + "," } r += s.length;
			var h = [1, , ]; Array.prototype[1] = "proto"; r += "," + rem(h) + "," + h.length; delete Array.prototype[1]; checkEval(r, "TypeError,TypeError,TypeError,TypeError,1,proto,1");
});

testCase(2, function () {
function add(a, x) { a.push(x) } var log = "";
			for (var i = 0; i < 80; i++) add([], i); Object.defineProperty(Array.prototype, "0", { set(v) { log += "set" + v }, configurable: true });
			var a = []; add(a, 9); delete Array.prototype[0]; checkEval(log + " " + a.length, "set9 1");
});

testCase(3, function () {
var o = { a: [], get g() { return this.a.length }, f(x) { this.a.push(x); return this.g } }; var r = [];
			for (var i = 0; i < 70; i++) r.push(o.f(i)); checkEval(r.slice(-2).join() + " " + o.a.length, "69,70 70");
});

testCase(4, function () {
function add(a, x) { a.push(x) } var a = []; for (var i = 0; i < 70; i++) add(a, i); var saved = Array.prototype.push, log = "";
			Array.prototype.push = function (x) { log += "mine" + x; return 0 }; add(a, 1); Array.prototype.push = saved; checkEval(log + " " + a.length, "mine1 70");
});

;__ce.end(undefined);
