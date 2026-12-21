/*---
description: go-quickjs TestIntersectionSeesChanges
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const out = [];
		{ const s = new Set([1, 2, 3]); const other = { size: 10, has(v) { if (v === 1) { s.delete(2); s.add(4); } return true; }, keys() { return [][Symbol.iterator](); } };
		  out.push([...s.intersection(other)].join()); }
		{ const s = new Set([1, 2, 3]); const other = { size: 10, has(v) { if (v === 1) s.delete(2); return v !== 3; }, keys() { return [][Symbol.iterator](); } };
		  out.push([...s.intersection(other)].join()); }
		{ const s = new Set([2, 3]); const other = { size: 1, has() { return true }, keys() { const it = [2, 3][Symbol.iterator](); return { next() { const r = it.next(); if (r.value === 3) s.delete(2); return r; } }; } };
		  out.push([...s.intersection(other)].join()); }
		{ const s = new Set([1, 2, 3]); const other = { size: 1, has() { return true }, keys() { const it = [3, 2, 5][Symbol.iterator](); return { next() { const r = it.next(); if (r.value === 3) s.delete(2); return r; } }; } };
		  out.push([...s.intersection(other)].join()); }
		checkEval(out.join(" | "), "1,3,4 | 1 | 2,3 | 3");

;__ce.end(undefined);
