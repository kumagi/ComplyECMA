/*---
description: go-quickjs TestAsyncModuleLoaderCancels
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(import("./hangs"), "[object Promise]");

;__ce.end(undefined);
