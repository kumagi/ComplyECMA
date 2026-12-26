/*---
description: jint BitwiseLaneTests::NegativeZeroBehavesLikePositiveZero
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var nz = -0;
    var x = 7;
    return (nz ^ x) + ':' + (1 / (nz | 0));
})(), "7:Infinity");

;__ce.end(undefined);
