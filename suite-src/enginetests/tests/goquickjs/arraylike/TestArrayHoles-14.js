/*---
description: go-quickjs TestArrayHoles
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(String(0 in [1, , 3].slice(1)), "false");

;__ce.end(undefined);
