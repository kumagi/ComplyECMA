/*---
description: go-quickjs TestAsyncModuleLoaderSharesTheLimit
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(globalThis.bg = import("./bg.mjs"), "[object Promise]");

;__ce.end(undefined);
