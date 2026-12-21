/*---
description: go-quickjs TestArrayIterationRespectsTheProtocol
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var [a, b] = [1, 2]; checkEval(a + "," + b, "1,2");

;__ce.end(undefined);
