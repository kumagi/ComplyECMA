/*---
description: jint SumOfProductsLaneTests::GetterBaseDeclinesAndFiresExactlyOnce
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var reads = 0;
    var target = [4, 5];
    var p = new Proxy(target, { get(t, k, r) { if (k === '0' || k === '1') { reads++; } return Reflect.get(t, k, r); } });
    var sink = [];
    sink[0] = p[0] * 2 + p[1] * 3;   // 8 + 15 = 23
    return sink[0] + ':' + reads;
})(), "23:2");

;__ce.end(undefined);
