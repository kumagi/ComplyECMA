/*---
description: jint ObjectSpreadShapeTests::SpreadResultStaysFullyMutable
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var o = { ...{ a: 1, b: 2 } };
    o.c = 3;
    delete o.a;
    Object.defineProperty(o, 'd', { value: 4, enumerable: true, writable: false, configurable: false });
    var dDesc = Object.getOwnPropertyDescriptor(o, 'd');
    return JSON.stringify({ keys: Object.keys(o), c: o.c, d: o.d, dWritable: dDesc.writable });
})(), "{\"keys\":[\"b\",\"c\",\"d\"],\"c\":3,\"d\":4,\"dWritable\":false}");

;__ce.end(undefined);
