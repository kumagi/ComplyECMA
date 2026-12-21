/*---
description: go-quickjs TestDiscardedMemberStores
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {}; o.x = 1; checkEval(o.x, "1");
});

testCase(1, function () {
var o = {}; o["y"] = 2; checkEval(o.y, "2");
});

testCase(2, function () {
var o = [0]; o[0] = 3; checkEval(o[0], "3");
});

testCase(3, function () {
var o = {}; for (var i = 0; i < 3; i++) o.n = i; checkEval(o.n, "2");
});

testCase(4, function () {
var o = {a: {}}; o.a.b = 1; checkEval(o.a.b, "1");
});

testCase(5, function () {
var log = []
		  var o = {}
		  var k = {toString() { log.push("key"); return "k" }}
		  o[k] = (log.push("value"), 1)
		  checkEval(log.join(), "value,key");
});

testCase(6, function () {
var log = []
		  var o = {set v(x) { log.push("set") }}
		  o.v = (log.push("value"), 1)
		  checkEval(log.join(), "value,set");
});

testCase(7, function () {
var o = {set v(x) { this.got = x * 2 }}; o.v = 3; checkEval(o.got, "6");
});

testCase(8, function () {
var o = new Proxy({}, {set(t, k, v) { t[k] = v + "!"; return true }})
		  o.x = "a"
		  checkEval(o.x, "a!");
});

testCase(9, function () {
checkEval((0, eval)("\"use strict\"\n\t\t  var o = Object.freeze({x: 1})\n\t\t  try { o.x = 2; \"no throw\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(10, function () {
var o = Object.freeze({x: 1}); o.x = 2; checkEval(o.x, "1");
});

testCase(11, function () {
checkEval((0, eval)("\"use strict\"\n\t\t  try { (null).x = 1; \"no throw\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(12, function () {
checkEval((0, eval)("try { undefined[0] = 1; \"no throw\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(13, function () {
checkEval((0, eval)("var o = {}\n\t\t  try { o[Symbol.toPrimitive ? {toString() { throw new RangeError() }} : 0] = 1 }\n\t\t  catch (e) { e.constructor.name }"), "RangeError");
});

testCase(14, function () {
class A { constructor() { this.v = 1 } }
		  class B extends A {
		    constructor() { super(); super.v = 5 }
		  }
		  checkEval(new B().v, "5");
});

testCase(15, function () {
class C {
		    #p = 0
		    set(v) { this.#p = v }
		    get() { return this.#p }
		  }
		  var c = new C(); c.set(4); checkEval(c.get(), "4");
});

testCase(16, function () {
var o = {}; var r = (o.x = 7); checkEval([r, o.x].join(), "7,7");
});

testCase(17, function () {
var a = {}, b = {}; a.v = b.v = 3; checkEval([a.v, b.v].join(), "3,3");
});

testCase(18, function () {
var o = {}; checkEval([o.x = 1, o.x].join(), "1,1");
});

testCase(19, function () {
checkEval(eval("var o = {}; o.x = 9"), "9");
});

;__ce.end(undefined);
