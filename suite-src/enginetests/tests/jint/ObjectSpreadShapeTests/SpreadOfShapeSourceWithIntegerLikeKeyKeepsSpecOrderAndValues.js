/*---
description: jint ObjectSpreadShapeTests::SpreadOfShapeSourceWithIntegerLikeKeyKeepsSpecOrderAndValues
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var src = { a: 1, '0': 2, b: 3 };
    var o = { ...src };
    return JSON.stringify({ keys: Object.keys(o), zero: o['0'], a: o.a, b: o.b });
})(), "{\"keys\":[\"0\",\"a\",\"b\"],\"zero\":2,\"a\":1,\"b\":3}");

;__ce.end(undefined);
