/*---
description: go-quickjs TestLongBigIntOperationsUnderAMemoryLimit
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const x = (1n << 100000n) / 3n;
		const s = String(x * x);
		checkEval([s.length, BigInt(s) === x * x, (x * x) / x === x, (x * x + 5n) % x].join(), "60206,true,true,5");

;__ce.end(undefined);
