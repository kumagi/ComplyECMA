/*---
description: go-quickjs TestDynamicImportReferrer
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(import("./e.mjs"), "[object Promise]");

;__ce.end(undefined);
