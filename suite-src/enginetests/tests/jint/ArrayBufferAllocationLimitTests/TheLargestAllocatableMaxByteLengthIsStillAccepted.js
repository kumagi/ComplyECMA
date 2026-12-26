/*---
description: jint ArrayBufferAllocationLimitTests::TheLargestAllocatableMaxByteLengthIsStillAccepted
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(8, { maxByteLength: 2147483591 });
b.resize(16);
checkEval([b.maxByteLength, b.byteLength, b.resizable].join(), "2147483591,16,true");

;__ce.end(undefined);
