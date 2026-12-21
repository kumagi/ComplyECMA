/*---
description: go-quickjs TestUnicodeLastIndexInAPair
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const out = [];
		{ const r = /\udc00/uy; r.lastIndex = 1; out.push(JSON.stringify(r.exec("\ud800\udc00"))); }
		{ const r = /\udc00/ug; r.lastIndex = 1; out.push(JSON.stringify(r.exec("\ud800\udc00")) + " " + r.lastIndex); }
		{ const r = /./uy; r.lastIndex = 1; const m = r.exec("\ud800\udc00"); out.push(m.index + " " + m[0].length + " " + r.lastIndex); }
		{ const r = /./vg; r.lastIndex = 1; const m = r.exec("\ud800\udc00x"); out.push(m.index + " " + m[0].length + " " + r.lastIndex); }
		{ const r = /\udc00/y; r.lastIndex = 1; out.push(JSON.stringify(r.exec("\ud800\udc00"))); }
		checkEval(out.join(" | "), "null | null 0 | 0 2 2 | 0 2 2 | [\"\\udc00\"]");

;__ce.end(undefined);
