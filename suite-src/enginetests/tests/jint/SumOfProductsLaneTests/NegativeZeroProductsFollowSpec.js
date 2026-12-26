/*---
description: jint SumOfProductsLaneTests::NegativeZeroProductsFollowSpec
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var a = [0, -1];
    var r = [];
    r[0] = a[0] * a[1] + a[0] * a[1];
    return Object.is(r[0], -0) + ':' + Object.is(a[0] * a[1] + a[0] * 0, 0);
})(), "true:true");

;__ce.end(undefined);
