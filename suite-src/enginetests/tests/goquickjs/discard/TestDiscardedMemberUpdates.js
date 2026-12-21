/*---
description: go-quickjs TestDiscardedMemberUpdates
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {x: 1}; o.x += 2; checkEval(o.x, "3");
});

testCase(1, function () {
var o = {x: 1}; o.x -= 2; checkEval(o.x, "-1");
});

testCase(2, function () {
var o = {x: 2}; o.x *= 3; checkEval(o.x, "6");
});

testCase(3, function () {
var o = {x: 7}; o.x /= 2; checkEval(o.x, "3.5");
});

testCase(4, function () {
var o = {x: 7}; o.x %= 4; checkEval(o.x, "3");
});

testCase(5, function () {
var o = {x: 2}; o.x **= 3; checkEval(o.x, "8");
});

testCase(6, function () {
var o = {x: 1}; o.x <<= 3; checkEval(o.x, "8");
});

testCase(7, function () {
var o = {x: 8}; o.x >>= 2; checkEval(o.x, "2");
});

testCase(8, function () {
var o = {x: -8}; o.x >>>= 28; checkEval(o.x, "15");
});

testCase(9, function () {
var o = {x: 6}; o.x &= 3; checkEval(o.x, "2");
});

testCase(10, function () {
var o = {x: 6}; o.x |= 1; checkEval(o.x, "7");
});

testCase(11, function () {
var o = {x: 6}; o.x ^= 3; checkEval(o.x, "5");
});

testCase(12, function () {
var o = {x: "a"}; o.x += "b"; checkEval(o.x, "ab");
});

testCase(13, function () {
var o = {x: 1}; for (var i = 0; i < 4; i++) o.x += i; checkEval(o.x, "7");
});

testCase(14, function () {
var o = {a: 1}; var k = "a"; o[k] += 1; checkEval(o.a, "2");
});

testCase(15, function () {
var a = [1, 2]; a[0] += 10; checkEval(a.join(), "11,2");
});

testCase(16, function () {
var log = []
		  var o = {a: 1}
		  var k = {toString() { log.push("key"); return "a" }}
		  o[k] += (log.push("value"), 1)
		  checkEval(log.join() + "=" + o.a, "key,value=2");
});

testCase(17, function () {
var log = []
		  var o = {_v: 1,
		           get v() { log.push("get"); return this._v },
		           set v(x) { log.push("set"); this._v = x }}
		  o.v += 1
		  checkEval(log.join() + "=" + o._v, "get,set=2");
});

testCase(18, function () {
class C { #n = 1; add(v) { this.#n += v; return this.#n } }
		  checkEval(new C().add(4), "5");
});

testCase(19, function () {
class A {}
		  A.prototype.w = 10
		  class B extends A { bump() { super.w += 2; return [this.w, A.prototype.w].join() } }
		  checkEval(new B().bump(), "12,10");
});

testCase(20, function () {
var o = {x: 0}; o.x ||= 5; checkEval(o.x, "5");
});

testCase(21, function () {
var o = {x: 3}; o.x ||= 5; checkEval(o.x, "3");
});

testCase(22, function () {
var o = {x: 1}; o.x &&= 5; checkEval(o.x, "5");
});

testCase(23, function () {
var o = {x: 0}; o.x &&= 5; checkEval(o.x, "0");
});

testCase(24, function () {
var o = {}; o.x ??= 5; checkEval(o.x, "5");
});

testCase(25, function () {
var o = {x: null}; o.x ??= 5; checkEval(o.x, "5");
});

testCase(26, function () {
var o = {x: 0}; for (var i = 0; i < 3; i++) o.x ||= i; checkEval(o.x, "1");
});

testCase(27, function () {
checkEval((0, eval)("\"use strict\"\n\t\t  var o = Object.freeze({x: 1})\n\t\t  try { o.x += 1; \"no throw\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(28, function () {
var o = {get x() { return 1 }}
		  "use strict"
		  o.x += 1
		  checkEval(o.x, "1");
});

testCase(29, function () {
var o = {x: 1}; var r = (o.x += 2); checkEval([r, o.x].join(), "3,3");
});

testCase(30, function () {
var o = {x: 1}; checkEval([o.x += 1, o.x].join(), "2,2");
});

testCase(31, function () {
checkEval(eval("var o = {x: 1}; o.x += 4"), "5");
});

;__ce.end(undefined);
