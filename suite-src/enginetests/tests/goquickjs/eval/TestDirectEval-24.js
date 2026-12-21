/*---
description: go-quickjs TestDirectEval
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
eval("var v = 1");
		  checkEval(String(Object.getOwnPropertyDescriptor(globalThis, "v").configurable), "true");

;__ce.end(undefined);
