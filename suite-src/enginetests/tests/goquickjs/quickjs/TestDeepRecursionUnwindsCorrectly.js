/*---
description: go-quickjs TestDeepRecursionUnwindsCorrectly
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

		function sum(n) { if (n === 0) return 0; const rest = sum(n - 1); return n + rest; }
		checkEval(sum(1000), "500500");

;__ce.end(undefined);
