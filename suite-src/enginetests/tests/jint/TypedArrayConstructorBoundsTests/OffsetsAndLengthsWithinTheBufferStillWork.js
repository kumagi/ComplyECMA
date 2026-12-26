/*---
description: jint TypedArrayConstructorBoundsTests::OffsetsAndLengthsWithinTheBufferStillWork
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Int32Array(new ArrayBuffer(16), 4).length
;
checkEval(new Int32Array(new ArrayBuffer(16), 4).byteOffset, "4");
checkEval(new Int32Array(new ArrayBuffer(16), 8, 2).length, "2");
checkEval(new Int32Array(new ArrayBuffer(16)).length, "4");

;__ce.end(undefined);
