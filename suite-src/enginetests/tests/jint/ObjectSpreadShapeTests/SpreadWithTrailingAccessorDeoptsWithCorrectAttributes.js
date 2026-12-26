/*---
description: jint ObjectSpreadShapeTests::SpreadWithTrailingAccessorDeoptsWithCorrectAttributes
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var src = { a: 1, b: 2 };
    var o = { ...src, get g() { return this.a + this.b; } };
    var d = Object.getOwnPropertyDescriptor(o, 'g');
    return JSON.stringify({
        keys: Object.keys(o),
        g: o.g,
        hasGetter: typeof d.get === 'function',
        enumerable: d.enumerable,
        configurable: d.configurable
    });
})(), "{\"keys\":[\"a\",\"b\",\"g\"],\"g\":3,\"hasGetter\":true,\"enumerable\":true,\"configurable\":true}");

;__ce.end(undefined);
