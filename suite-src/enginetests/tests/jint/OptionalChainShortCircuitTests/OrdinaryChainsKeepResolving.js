/*---
description: jint OptionalChainShortCircuitTests::OrdinaryChainsKeepResolving
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
({ a: 1 })?.a
;
checkEval(({ a: { b: [10, 20] } })?.a.b[1], "20");
checkEval((function () {
    var o = {
        a: {
            b: function () { return this._b.bind(this); },
            _b: function () { return this.__b; },
            __b: { c: 42 }
        }
    };
    return [
        o?.a?.['b']?.()?.()?.c,
        o.a.b()().c,
        o?.a.b?.()().c,
        o?.missing?.['x']?.()?.()?.y
    ].join(',');
})(), "42,42,42,");

;__ce.end(undefined);
