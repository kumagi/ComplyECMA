/*---
description: go-quickjs TestJITTopLevel
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var g = 0; let l = 1; const c = 2;
			for (let i = 0; i < 3000; i++) { g += i * c; l = (l + g) % 1000003 }
			var out = g + ":" + l
;
checkEval(String(out), "8997000:972004");
});

testCase(1, function () {
let a = []; for (let i = 0; i < 3000; i++) a.push(i * 2);
			let t = 0; for (const v of a) t += v;
			class P { constructor(x) { this.x = x } }
			const ps = []; for (let i = 0; i < 3000; i++) ps.push(new P(i));
			let u = 0; for (const p of ps) u += p.x;
			var out = t + ":" + u
;
checkEval(String(out), "8997000:4498500");
});

testCase(2, function () {
this.k = 0; function f(x) { return x + 1 }
			let t = 0; for (let i = 0; i < 3000; i++) { const h = () => i; this.k += h(); t = f(t) }
			var out = this.k + ":" + t
;
checkEval(String(out), "4498500:3000");
});

testCase(3, function () {
let caught = 0;
			for (let i = 0; i < 3000; i++) { try { if (later > 0) caught-- } catch (e) { caught += e instanceof ReferenceError ? 1 : 0 } }
			let later = 1; var out = caught
;
checkEval(String(out), "3000");
});

testCase(4, function () {
let n = 0;
			for (let i = 0; i < 3000; i++) { try { if (i % 7 == 0) throw new Error("x" + i); n++ } catch (e) { n += e.message.length } }
			var out = n
;
checkEval(String(out), "4556");
});

testCase(5, function () {
let shared = 5; var base = 3;
;
let s = 0; for (let i = 0; i < 3000; i++) s += shared * base + i; var out = s
;
checkEval(String(out), "4543500");
});

testCase(6, function () {
var out = (0, eval)("var q = 0; for (let i = 0; i < 3000; i++) q += i; q");
			function f() { var p = 1; eval("for (var i = 0; i < 3000; i++) p += i"); return p }
			out += ":" + f()
;
checkEval(String(out), "4498500:4498501");
});

;__ce.end(undefined);
