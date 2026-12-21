/*---
description: go-quickjs TestSetterCache
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class A { set v(x) { this.log.push("A" + x) } } class B extends A {} class C extends B { constructor() { super(); this.log = [] } }
		  var o = new C(); for (var i = 0; i < 3; i++) o.v = i
		  Object.defineProperty(A.prototype, "v", { set(x) { this.log.push("A2:" + x) }, configurable: true }); o.v = 3
		  Object.defineProperty(o, "v", { value: "own", writable: true, configurable: true }); o.v = 4
		  checkEval(o.log.join() + " " + o.v, "A0,A1,A2,A2:3 4");
});

testCase(1, function () {
var proto = { set v(x) { this.got = x } }, objs = [], r = []
		  for (var i = 0; i < 4; i++) { var o = Object.create(proto); o.v = i; objs.push(o.got) } r.push(objs.join())
		  Object.defineProperty(proto, "v", { value: 0, writable: true, configurable: true })
		  var o2 = Object.create(proto); o2.v = 9; r.push(o2.v, Object.keys(o2).join(), proto.v)
		  var f = Object.freeze(Object.create({ set w(x) { r.push("frozen set " + x) } })); for (var i = 0; i < 2; i++) f.w = i
		  checkEval(r.join(" "), "0,1,2,3 9 v 0 frozen set 0 frozen set 1");
});

testCase(3, function () {
var proto = { set v(x) { this.seen = x } }, o = Object.create(proto), r = []
		  function put(o, x) { o.v = x } function putStrict(o, x) { "use strict"; o.v = x }
		  for (var i = 0; i < 3; i++) { put(o, i); putStrict(o, i) }
		  Object.defineProperty(proto, "v", { get() { return "g" }, set: undefined, configurable: true })
		  put(o, 9); try { putStrict(o, 9) } catch (e) { r.push(e.name) }
		  r.push(o.seen, Object.keys(o).join(), o.v); checkEval(r.join(), "TypeError,2,seen,g");
});

testCase(4, function () {
var o = { get g() { return 1 } }, s = 0; for (var i = 0; i < 3; i++) { o.g = i; s += o.g }
		  function W() {} Object.defineProperty(W.prototype, "x", { set(v) { this.y = v * 2 }, configurable: true })
		  var w = new W(); function put(o, v) { o.x = v } for (var i = 0; i < 5; i++) put(w, i)
		  checkEval(s + " " + w.y + " " + Object.keys(w).join(), "3 8 y");
});

;__ce.end(undefined);
