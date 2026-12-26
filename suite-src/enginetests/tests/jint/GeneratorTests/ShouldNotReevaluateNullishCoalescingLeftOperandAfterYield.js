/*---
description: jint GeneratorTests::ShouldNotReevaluateNullishCoalescingLeftOperandAfterYield
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function* gen() {
        let d = 0;
        const getNullish = () => (++d, null);
        const v = getNullish() ?? (yield "wait");
        return [d, v];
    }
    const g = gen();
    g.next();
    return JSON.stringify(g.next("done").value);
})(), "[1,\"done\"]");

;__ce.end(undefined);
