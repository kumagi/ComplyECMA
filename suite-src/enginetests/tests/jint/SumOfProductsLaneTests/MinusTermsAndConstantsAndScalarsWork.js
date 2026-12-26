/*---
description: jint SumOfProductsLaneTests::MinusTermsAndConstantsAndScalarsWork
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var v = [2, 3, 4];
    var cos = 0.5, sin = 0.25;
    var out1 = [];
    out1[0] = v[1] * cos - v[2] * sin;
    out1[1] = v[1] * sin + v[2] * cos;
    out1[2] = v[0] * 2 - v[1] * 3 + v[2] * 0.5;
    return out1.join(',');
})(), "0.5,2.75,-3");

;__ce.end(undefined);
