/*---
description: go-quickjs TestAsyncFunctions
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
async function f() { return 1; } checkEval(typeof f().then, "function");

;__ce.end(undefined);
