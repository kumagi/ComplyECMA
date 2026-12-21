/*---
description: go-quickjs TestRuntimesAreIsolated
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(globalThis.leaked = "from a", "from a");

;__ce.end(undefined);
