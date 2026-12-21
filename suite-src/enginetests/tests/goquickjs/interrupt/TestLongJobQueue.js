/*---
description: go-quickjs TestLongJobQueue
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var n = 0; (async () => { for (let i = 0; i < 1.1e6; i++) await null; n = 1 })(); checkEval(0, "0");

;__ce.end(undefined);
