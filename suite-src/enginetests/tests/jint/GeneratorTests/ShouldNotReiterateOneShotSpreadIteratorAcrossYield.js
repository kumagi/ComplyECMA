/*---
description: jint GeneratorTests::ShouldNotReiterateOneShotSpreadIteratorAcrossYield
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function* inner() { yield "a"; yield "b"; yield "c"; }
    function* outer() {
        const g = inner();
        const r = [...g, yield "wait"];
        return r;
    }
    const o = outer();
    o.next();
    return JSON.stringify(o.next("d").value);
})(), "[\"a\",\"b\",\"c\",\"d\"]");

;__ce.end(undefined);
