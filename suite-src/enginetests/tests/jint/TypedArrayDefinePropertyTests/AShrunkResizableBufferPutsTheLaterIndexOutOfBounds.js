/*---
description: jint TypedArrayDefinePropertyTests::AShrunkResizableBufferPutsTheLaterIndexOutOfBounds
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var buffer = new ArrayBuffer(8, { maxByteLength: 8 });
var ta = new Int32Array(buffer);
buffer.resize(4);
var inBounds = Reflect.defineProperty(ta, 0, {});
var outOfBounds = Reflect.defineProperty(ta, 1, {});
;
checkEval(inBounds, "true");
checkEval(outOfBounds, "false");

;__ce.end(undefined);
