/*---
description: go-quickjs TestSharedMemoryGrowth
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new SharedArrayBuffer(0, { maxByteLength: 2 ** 31 }), "[object SharedArrayBuffer]");

;__ce.end(undefined);
