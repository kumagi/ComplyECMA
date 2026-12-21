/*---
description: go-quickjs TestAssigningThroughAPrimitive
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () { (0).nowhere = 1; return "ok" })(), "ok");

;__ce.end(undefined);
