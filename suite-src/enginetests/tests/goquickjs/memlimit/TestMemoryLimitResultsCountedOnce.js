/*---
description: go-quickjs TestMemoryLimitResultsCountedOnce
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

		let a = new Array(2e5).fill(1), s = "x".repeat(3e6), n = 0;
		for (let i = 0; i < 40; i++) {
			n += a.sort().length + s.trim().length + s.toString().length;
			n += a.slice().length + [s, "y"].join("").length + [...a].length;
			n += JSON.stringify(a).length;
		}
		checkEval(n, "400000080");

;__ce.end(undefined);
