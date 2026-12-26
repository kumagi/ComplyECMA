/*---
description: jint ObjectSpreadShapeTests::SpreadNotFirstElementStreamsAndKeepsOrder
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var src = { b: 2, c: 3 };
    var o = { a: 1, ...src, d: 4 };
    return JSON.stringify({ keys: Object.keys(o), values: Object.values(o) });
})(), "{\"keys\":[\"a\",\"b\",\"c\",\"d\"],\"values\":[1,2,3,4]}");

;__ce.end(undefined);
