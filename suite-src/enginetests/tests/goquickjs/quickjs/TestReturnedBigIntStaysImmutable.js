/*---
description: go-quickjs TestReturnedBigIntStaysImmutable
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function make(x, y) { let r = x * y; r = r + x; return r }
		function bump(x) { let a = x; a = a + 1n; a = a + 1n; return a + 0n }
		for (let i = 0; i < 500; i++) bump(make(1n << 80n, 3n));
		const kept = make(1n << 80n, 3n);
		const next = bump(kept);
		checkEval(String(kept) + ":" + String(next), "4835703278458516698824704:4835703278458516698824706");

;__ce.end(undefined);
