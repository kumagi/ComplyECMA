/*---
description: go-quickjs TestArrayHoles
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = [1, 2]; delete a[0]; checkEval(String(0 in a), "false");

;__ce.end(undefined);
