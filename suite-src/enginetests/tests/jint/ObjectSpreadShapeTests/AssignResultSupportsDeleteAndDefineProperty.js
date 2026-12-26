/*---
description: jint ObjectSpreadShapeTests::AssignResultSupportsDeleteAndDefineProperty
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var o = Object.assign({}, { a: 1, b: 2, c: 3 });
    delete o.b;
    Object.defineProperty(o, 'd', { value: 4, enumerable: false });
    return JSON.stringify({ keys: Object.keys(o), a: o.a, d: o.d, hasB: 'b' in o });
})(), "{\"keys\":[\"a\",\"c\"],\"a\":1,\"d\":4,\"hasB\":false}");

;__ce.end(undefined);
