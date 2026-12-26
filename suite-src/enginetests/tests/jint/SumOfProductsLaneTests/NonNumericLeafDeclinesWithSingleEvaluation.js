/*---
description: jint SumOfProductsLaneTests::NonNumericLeafDeclinesWithSingleEvaluation
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var a = [2, 'x'];
    var r = [];
    r[0] = a[0] * 3 + a[1] * 2;   // 6 + NaN ('x'*2) = NaN
    r[1] = a[0] * 3 + a[0] * 2;   // 10
    return r.map(x => '' + x).join(',');
})(), "NaN,10");

;__ce.end(undefined);
