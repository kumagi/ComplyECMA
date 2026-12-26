/*---
description: jint ObjectSpreadShapeTests::ObjectRestParameterForm
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function f({ a, ...r }) { return JSON.stringify({ keys: Object.keys(r), b: r.b, c: r.c }); }
    return f({ a: 1, b: 2, c: 3 });
})(), "{\"keys\":[\"b\",\"c\"],\"b\":2,\"c\":3}");

;__ce.end(undefined);
