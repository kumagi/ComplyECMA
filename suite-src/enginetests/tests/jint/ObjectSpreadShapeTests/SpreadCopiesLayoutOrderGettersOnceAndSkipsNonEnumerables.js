/*---
description: jint ObjectSpreadShapeTests::SpreadCopiesLayoutOrderGettersOnceAndSkipsNonEnumerables
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var calls = 0;
    var sym = Symbol('s');
    var src = { a: 1, get b() { calls++; return 2; }, c: 3 };
    Object.defineProperty(src, 'hidden', { value: 42, enumerable: false });
    src[sym] = 'symval';
    var o = { ...src };
    var bDesc = Object.getOwnPropertyDescriptor(o, 'b');
    return JSON.stringify({
        keys: Object.keys(o),
        values: [o.a, o.b, o.c],
        calls: calls,
        hasHidden: Object.prototype.hasOwnProperty.call(o, 'hidden'),
        symCopied: o[sym],
        bIsData: bDesc.get === undefined && bDesc.value === 2
    });
})(), "{\"keys\":[\"a\",\"b\",\"c\"],\"values\":[1,2,3],\"calls\":1,\"hasHidden\":false,\"symCopied\":\"symval\",\"bIsData\":true}");

;__ce.end(undefined);
