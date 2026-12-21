/*---
description: go-quickjs TestInstanceOfAndNewPrototype
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function F() {} var r = [];
			for (const v of [1, "s", null, undefined, true, Symbol(), 1n, {}, new F, Object.create(F.prototype)]) r.push(v instanceof F);
			checkEval(r.join(), "false,false,false,false,false,false,false,false,true,true");
});

testCase(1, function () {
function F() {} var B = F.bind(null), P = new Proxy(F, {}), r = [];
			for (const v of [1, new F]) r.push(v instanceof B, v instanceof P); checkEval(r.join(), "false,false,true,true");
});

testCase(2, function () {
class C {} var r = [1 instanceof C, new C instanceof C, "x" instanceof Object, (() => 1) instanceof Function]; checkEval(r.join(), "false,true,false,true");
});

testCase(3, function () {
var log = [], H = { [Symbol.hasInstance](v) { log.push(typeof v); return v === 1 } }; checkEval([1 instanceof H, 2 instanceof H, log.join()].join(), "true,false,number,number");
});

testCase(4, function () {
checkEval((0, eval)("try { 1 instanceof {} } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(5, function () {
function F() {} var P = new Proxy(F, { get(t, k) { if (k === "prototype") log.push("trap"); return Reflect.get(t, k) } }), log = [];
			checkEval([1 instanceof P, ({}) instanceof P, log.join()].join(), "false,false,trap");
});

testCase(6, function () {
function F() { this.a = 1 } var o1 = new F; F.prototype = { kind: "new" }; var o2 = new F;
			checkEval([Object.getPrototypeOf(o1) === Object.getPrototypeOf(o2), o2.kind, o2 instanceof F, o1 instanceof F].join(), "false,new,true,false");
});

testCase(7, function () {
function F() {} F.prototype = 3; var o = new F; checkEval(Object.getPrototypeOf(o) === Object.prototype, "true");
});

testCase(8, function () {
function F() {} var log = [], NT = new Proxy(F, { get(t, k) { log.push(String(k)); return k === "prototype" ? { tag: 7 } : t[k] } });
			var o = Reflect.construct(F, [], NT); checkEval([o.tag, log.join()].join(), "7,prototype");
});

testCase(9, function () {
function F() {} var B = F.bind(null); var o = new B; checkEval([o instanceof F, Object.getPrototypeOf(o) === F.prototype].join(), "true,true");
});

testCase(10, function () {
function F() {} for (var i = 0; i < 3; i++) new F; F.prototype = null; checkEval(Object.getPrototypeOf(new F) === Object.prototype, "true");
});

;__ce.end(undefined);
