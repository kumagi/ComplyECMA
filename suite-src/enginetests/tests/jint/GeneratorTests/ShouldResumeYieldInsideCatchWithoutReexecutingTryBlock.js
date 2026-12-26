/*---
description: jint GeneratorTests::ShouldResumeYieldInsideCatchWithoutReexecutingTryBlock
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function* gen() {
        let tries = 0;
        try {
            tries++;
            throw 1;
        } catch (e) {
            yield;
            return tries;
        }
    }
    const g = gen();
    g.next();
    return g.next().value;
})(), "1");

;__ce.end(undefined);
