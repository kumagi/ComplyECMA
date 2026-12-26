/*---
description: jint OptionalChainShortCircuitTests::ShortCircuitSkipsTheRestOfTheChainWithoutEvaluatingIt
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
delete undefined?.x[y + 1]
;
checkEval((function () {
    var calls = 0;
    var a = { b: { c: { d: function () { calls++; return a; } } } };
    a.b.c.d?.()?.b?.c?.d;

    var reads = 0;
    var g = { get b() { reads++; return { c: {} }; } };
    g.b?.c?.d;
    g.b?.c?.d;

    return calls + ',' + reads;
})(), "1,2");

;__ce.end(undefined);
