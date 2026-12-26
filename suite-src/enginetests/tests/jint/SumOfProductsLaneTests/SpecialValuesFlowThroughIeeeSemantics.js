/*---
description: jint SumOfProductsLaneTests::SpecialValuesFlowThroughIeeeSemantics
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var a = [NaN, Infinity, -Infinity, 0, 5];
    var r = [];
    r[0] = a[0] * 2 + a[4] * 1;        // NaN
    r[1] = a[1] * 2 + a[4] * 1;        // Infinity
    r[2] = a[1] * 1 + a[2] * 1;        // Infinity + -Infinity = NaN
    r[3] = a[3] * 1 + a[3] * 1;        // 0
    return r.map(x => '' + x).join(',');
})(), "NaN,Infinity,NaN,0");

;__ce.end(undefined);
