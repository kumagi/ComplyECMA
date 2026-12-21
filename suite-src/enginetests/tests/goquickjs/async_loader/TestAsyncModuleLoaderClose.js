/*---
description: go-quickjs TestAsyncModuleLoaderClose
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(import("./later.mjs"), "[object Promise]");

;__ce.end(undefined);
