/*---
description: go-quickjs TestJITNullish
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function f(a) { let s = ""; for (let i = 0; i < a.length; i++) s += (a[i] ?? "d") + ","; return s }
			const a = [null, undefined, 0, "", false, NaN, "x", {}, [], 7]; let r = ""; for (let k = 0; k < 300; k++) r = f(a); checkEval(r, "d,d,0,,false,NaN,x,[object Object],,7,");
});

testCase(1, function () {
function f(a) { let n = 0; for (let i = 0; i < a.length; i++) { const o = a[i]; n += (o?.x ?? 1) + (o?.f?.() ?? 2) + (o?.["y"]?.z ?? 3) } return n }
			const a = [null, undefined, { x: 10 }, { f() { return 20 } }, { y: { z: 30 } }, { y: null }, 0]; let r = 0; for (let k = 0; k < 300; k++) r += f(a); checkEval(r, "28800");
});

testCase(2, function () {
function f(n) { let s = 0; for (let i = 0; i < n; i++) { const v = i % 3 ? i : null; s += v ?? -1 } return s }
			let r = 0; for (let k = 0; k < 100; k++) r += f(1000); checkEval(r, "33233300");
});

;__ce.end(undefined);
