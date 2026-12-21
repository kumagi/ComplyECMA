/*---
description: go-quickjs TestLocalUpdates
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
		let i = 5; const a = [i++, i, ++i, i, i--, --i, i];
		let s = "5"; const b = [s++, typeof s, s, ++s];
		let big = 1n; const c = [String(big++), String(big), String(--big)];
		let o = { valueOf() { o = 100; return 7; } }; const d = [o++, o];
		let k = 0; const f = () => k; const e = [k++, f(), ++k, f()];
		let u; const g = [u++, u];
		let n = null; const h = [n--, n];
		var arr = [10, 20, 30], j = 0; const m = [arr[j++], arr[j++], j];
		return JSON.stringify([a, b, c, d, e, g, h, m]);
	})(), "[[5,6,7,7,7,5,5],[5,\"number\",6,7],[\"1\",\"2\",\"1\"],[7,8],[0,1,2,2],[null,null],[0,-1],[10,20,2]]");

;__ce.end(undefined);
