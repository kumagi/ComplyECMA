/*---
description: jint GeneratorTests::ShouldNotReevaluateTemplateLiteralInterpolationsBeforeYield
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function* gen() {
        let i = 0;
        const s = `${++i}-${yield "wait"}-${++i}`;
        return [s, i];
    }
    const g = gen();
    g.next();
    return JSON.stringify(g.next("X").value);
})(), "[\"1-X-2\",2]");

;__ce.end(undefined);
