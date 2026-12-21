/*---
description: go-quickjs TestJITPrivateMembers
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class C { #x = 1; #y = 0.5; #m() { return this.#x * 2 } run(n) { let s = 0; for (let i = 0; i < n; i++) { this.#x = i; this.#y += 1; s += this.#m() + (#x in this ? 1 : 0) } return s + this.#y } }
			const c = new C(); let r = 0; for (let k = 0; k < 50; k++) r += c.run(2000); checkEval(r, "202550025");
});

testCase(1, function () {
function make(v) { return class { #x = v; static get(o) { let s = 0; for (let i = 0; i < 100; i++) s += o.#x; return s } } }
			const A = make(1), B = make(2), a = new A(), b = new B(); let r = "";
			for (let k = 0; k < 200; k++) r = A.get(a) + ":" + B.get(b);
			for (let k = 0; k < 3; k++) { try { A.get(b) } catch (e) { r += ":" + e.constructor.name } try { B.get(a) } catch (e) { r += ":" + e.constructor.name } } checkEval(r, "100:200:TypeError:TypeError:TypeError:TypeError:TypeError:TypeError");
});

testCase(2, function () {
class K { #k; static has(o) { let n = 0; for (let i = 0; i < 100; i++) if (#k in o) n++; return n } }
			const objs = [new K(), {}, new K(), Object.create(K.prototype)]; let r = 0; for (let k = 0; k < 400; k++) r += K.has(objs[k % 4]); checkEval(r, "20000");
});

testCase(3, function () {
class G { #v = 3; static #count = 0; get #twice() { return this.#v * 2 } set #twice(x) { this.#v = x / 2 } #f() {}
			step() { let s = 0; for (let i = 0; i < 100; i++) { this.#twice = i * 2; s += this.#twice; G.#count++ } return s }
			static count() { return G.#count } bad() { try { this.#f = 1 } catch (e) { return e.constructor.name } } }
			const g = new G(); let r = 0; for (let k = 0; k < 50; k++) r += g.step(); checkEval(r + ":" + G.count() + ":" + g.bad(), "495000:5000:TypeError");
});

testCase(4, function () {
class Q { #p = 0; constructor(extra) { if (extra) this.e = 1 } bump(n) { for (let i = 0; i < n; i++) this.#p += i; return this.#p } }
			const qs = [new Q(false), new Q(true)]; let r = 0; for (let k = 0; k < 200; k++) r += qs[k & 1].bump(100); checkEval(r, "49995000");
});

testCase(5, function () {
class S { #s = ""; grow(n) { for (let i = 0; i < n; i++) this.#s += i % 10; return this.#s.length } } let r = 0; for (let k = 0; k < 50; k++) r += new S().grow(500); checkEval(r, "25000");
});

;__ce.end(undefined);
