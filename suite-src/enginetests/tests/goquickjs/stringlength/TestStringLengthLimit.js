/*---
description: go-quickjs TestStringLengthLimit
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval("xy".repeat(1000).padEnd(3000, "z").length, "3000");

;__ce.end(undefined);
