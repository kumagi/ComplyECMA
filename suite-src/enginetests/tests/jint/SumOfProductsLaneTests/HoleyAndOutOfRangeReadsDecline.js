/*---
description: jint SumOfProductsLaneTests::HoleyAndOutOfRangeReadsDecline
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var a = [1, , 3];       // hole at 1 → undefined → NaN through multiplication
    var r = [];
    r[0] = a[0] * 2 + a[1] * 3;
    r[1] = a[0] * 2 + a[5] * 3;   // out of range → undefined
    return r.map(x => '' + x).join(',');
})(), "NaN,NaN");

;__ce.end(undefined);
