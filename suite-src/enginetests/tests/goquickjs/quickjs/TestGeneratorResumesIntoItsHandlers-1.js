/*---
description: go-quickjs TestGeneratorResumesIntoItsHandlers
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

		function* g() {
		  try { yield 1; yield 2 } finally { globalThis.ran = true }
		}
		var it = g()
		it.next()
		var r = it.return("early");
		checkEval([r.value, r.done, globalThis.ran].join(","), "early,true,true");

;__ce.end(undefined);
