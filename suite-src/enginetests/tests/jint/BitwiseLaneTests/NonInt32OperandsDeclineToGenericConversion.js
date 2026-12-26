/*---
description: jint BitwiseLaneTests::NonInt32OperandsDeclineToGenericConversion
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var frac = 3.7;
    var neg = -3.7;
    var nan = NaN;
    var inf = Infinity;
    var ninf = -Infinity;
    var big = 4294967298;   // 2^32 + 2 — beyond int32, ToInt32 wraps to 2
    var mask = 5;
    return [frac ^ mask, neg ^ mask, nan ^ mask, inf ^ mask, ninf ^ mask, big & -1,
            frac << 1, big >>> 0].join(',');
})(), "6,-8,5,5,5,2,6,2");

;__ce.end(undefined);
