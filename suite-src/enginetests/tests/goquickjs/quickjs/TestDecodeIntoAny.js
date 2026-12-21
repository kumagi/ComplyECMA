/*---
description: go-quickjs TestDecodeIntoAny
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(({n: 1, s: "x", b: true, a: [1,2], o: {k: "v"}}), "[object Object]");

;__ce.end(undefined);
