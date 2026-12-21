/*---
description: go-quickjs TestStringSearchIsLinear
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const s = "€" + "a".repeat(3.2e5);
		checkEval([s.indexOf("a".repeat(1.6e5) + "b"), s.lastIndexOf("b" + "a".repeat(1.6e5)),
		 "a".repeat(1e6).lastIndexOf("a".repeat(5e5))].join(), "-1,-1,500000");

;__ce.end(undefined);
