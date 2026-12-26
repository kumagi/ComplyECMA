/*---
description: jint SumOfProductsLaneTests::IntegerLeavesStayExact
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var a = [3, 7, 11, 13];
    var r = [];
    r[0] = a[0] * a[1] + a[2] * a[3];             // 21 + 143 = 164
    r[1] = a[3] * 1000000 + a[2] * 1000;          // 13011000
    return r.join(',') + ':' + (r[0] === 164) + ':' + Number.isInteger(r[1]);
})(), "164,13011000:true:true");

;__ce.end(undefined);
