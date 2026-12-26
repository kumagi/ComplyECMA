/*---
description: jint ObjectSpreadShapeTests::FromEntriesSymbolAndIntegerLikeKeys
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var sym = Symbol('k');
    var o = Object.fromEntries([[sym, 1], ['a', 2]]);
    var o2 = Object.fromEntries([['5', 'five'], ['a', 'x'], ['0', 'zero']]);
    return JSON.stringify({
        symVal: o[sym],
        a: o.a,
        keys2: Object.keys(o2),
        five: o2[5],
        zero: o2[0]
    });
})(), "{\"symVal\":1,\"a\":2,\"keys2\":[\"0\",\"5\",\"a\"],\"five\":\"five\",\"zero\":\"zero\"}");

;__ce.end(undefined);
