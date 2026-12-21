/*---
description: go-quickjs TestDeepRecursionDoesNotCorruptFrames
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

		function down(n) { return n === 0 ? 0 : 1 + down(n - 1); }
		checkEval(down(2000), "2000");

;__ce.end(undefined);
