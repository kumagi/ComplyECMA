/*---
description: go-quickjs TestDirectEval
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var w = 1;
		  checkEval(String(Object.getOwnPropertyDescriptor(globalThis, "w").configurable), "false");

;__ce.end(undefined);
