/*---
description: jint GeneratorTests::ShouldResumeYieldInsideIfWithoutReexecutingTest
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function* gen() {
        let tests = 0;
        if (++tests === 1) {
            yield;
            return tests;
        }
        return -1;
    }
    const g = gen();
    g.next();
    return g.next().value;
})(), "1");

;__ce.end(undefined);
