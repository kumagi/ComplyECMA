/*---
description: go-quickjs TestArrayToLocaleString
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Uint8Array([1, 2, 3]).toLocaleString(), "1,2,3");

;__ce.end(undefined);
