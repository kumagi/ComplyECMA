/*---
description: go-quickjs TestConstructedObjectShape
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class P { constructor(x, y) { this.x = x; this.y = y } }
		  checkEval(Object.keys(new P(1, 2)).join(), "x,y");
});

testCase(1, function () {
class P { constructor(x, y) { this.x = x; this.y = y } }
		  var p = new P(1, 2); checkEval([p.x, p.y].join(), "1,2");
});

testCase(2, function () {
class Q { constructor() { this.a = 1; this.b = 2; this.c = 3; this.d = 4; this.e = 5 } }
		  var q = new Q()
		  checkEval(Object.keys(q).join() + "=" + [q.a, q.e].join(), "a,b,c,d,e=1,5");
});

testCase(3, function () {
class R { constructor() { this.a = 1; this.b = 2; this.a = 3 } }
		  var r = new R(); checkEval(Object.keys(r).join() + "=" + r.a, "a,b=3");
});

testCase(4, function () {
class S { constructor(k) { this[k] = 1; this.z = 2 } }
		  checkEval(Object.keys(new S("q")).join(), "q,z");
});

testCase(5, function () {
class T { constructor() { var f = () => { this.a = 1 }; f(); this.b = 2 } }
		  checkEval(Object.keys(new T()).join(), "a,b");
});

testCase(6, function () {
class A { constructor() { this.a = 1 } }
		  class B extends A { constructor() { super(); this.b = 2 } }
		  checkEval(Object.keys(new B()).join(), "a,b");
});

testCase(7, function () {
class F { f = 1; g = 2; constructor() { this.h = 3 } }
		  checkEval(Object.keys(new F()).join(), "f,g,h");
});

testCase(8, function () {
function P(x) { this.x = x }
		  var p = new P(5); checkEval([Object.keys(p).join(), p.x].join(":"), "x:5");
});

testCase(9, function () {
class P { constructor() { this.x = 1 } }
		  class Q extends P {}
		  var o = Reflect.construct(P, [], Q);
		  checkEval([Object.keys(o).join(), Object.getPrototypeOf(o) === Q.prototype].join(), "x,true");
});

testCase(10, function () {
class P { constructor(x) { this.x = x } }
		  var B = P.bind(null, 7)
		  var p = new B(); checkEval([p.x, p instanceof P].join(), "7,true");
});

testCase(11, function () {
function P() { this.x = 1; return {y: 2} }
		  checkEval(Object.keys(new P()).join(), "y");
});

testCase(12, function () {
class P { constructor() { this.x = 1 } }
		  var p = new P(); p.late = 2
		  var d = Object.getOwnPropertyDescriptor(p, "x");
		  checkEval([Object.keys(p).join(), d.writable, d.enumerable, d.configurable].join(), "x,late,true,true,true");
});

testCase(13, function () {
class P { constructor() { this.x = 1 } }
		  var p = new P(); delete p.x; checkEval(Object.keys(p).length, "0");
});

;__ce.end(undefined);
