/*---
description: go-quickjs TestAssigningThroughAPrimitive
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () { "use strict"
		   try { (0).nowhere = 1; return "no throw" } catch (e) { return e.constructor.name } })(), "TypeError");

;__ce.end(undefined);
