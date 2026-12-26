/*---
description: jint ObjectSpreadShapeTests::AssignOverwritesAcrossSources
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var o = Object.assign({}, { a: 1, b: 2 }, { b: 3, c: 4 });
    return JSON.stringify({ keys: Object.keys(o), a: o.a, b: o.b, c: o.c });
})(), "{\"keys\":[\"a\",\"b\",\"c\"],\"a\":1,\"b\":3,\"c\":4}");

;__ce.end(undefined);
