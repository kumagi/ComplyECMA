/*---
description: jint TypedArrayWithShrinkTests::AnUnshrunkBufferCopiesEveryElement
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var buffer = new ArrayBuffer(16, { maxByteLength: 32 });
    var sample = new Int32Array(buffer, 4, 3);
    sample.set([1, 2, 3]);
    return Array.prototype.join.call(sample.with(-1, 9), ',');
})(), "1,2,9");

;__ce.end(undefined);
