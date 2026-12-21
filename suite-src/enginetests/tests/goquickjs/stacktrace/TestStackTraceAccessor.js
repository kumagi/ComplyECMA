/*---
description: go-quickjs TestStackTraceAccessor
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(JSON.stringify(Object.keys(new Error("x"))), "[]");

;__ce.end(undefined);
