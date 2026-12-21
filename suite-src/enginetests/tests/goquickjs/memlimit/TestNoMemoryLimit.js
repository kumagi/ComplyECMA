/*---
description: go-quickjs TestNoMemoryLimit
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new ArrayBuffer(64 << 20).byteLength, "67108864");

;__ce.end(undefined);
