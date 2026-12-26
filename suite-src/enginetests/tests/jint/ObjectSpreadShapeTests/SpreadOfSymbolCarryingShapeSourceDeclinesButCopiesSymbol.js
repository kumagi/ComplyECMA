/*---
description: jint ObjectSpreadShapeTests::SpreadOfSymbolCarryingShapeSourceDeclinesButCopiesSymbol
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var e = Symbol('e'), h = Symbol('h');
    var src = { a: 1, b: 2 };
    src[e] = 'enum';
    Object.defineProperty(src, h, { value: 'hidden', enumerable: false });
    var o = { ...src };
    return JSON.stringify({
        keys: Object.keys(o),
        a: o.a, b: o.b,
        enumSym: o[e],
        hiddenSym: o[h] === undefined
    });
})(), "{\"keys\":[\"a\",\"b\"],\"a\":1,\"b\":2,\"enumSym\":\"enum\",\"hiddenSym\":true}");

;__ce.end(undefined);
