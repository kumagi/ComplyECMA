/*---
description: jint GeneratorTests::ShouldResumeYieldInsideSwitchCaseWithoutReexecutingDiscriminant
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function* gen() {
        let discriminants = 0;
        switch (++discriminants) {
            case 1:
                yield;
                return discriminants;
            default:
                return -1;
        }
    }
    const g = gen();
    g.next();
    return g.next().value;
})(), "1");

;__ce.end(undefined);
