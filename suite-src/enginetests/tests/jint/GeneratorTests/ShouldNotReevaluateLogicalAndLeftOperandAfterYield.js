/*---
description: jint GeneratorTests::ShouldNotReevaluateLogicalAndLeftOperandAfterYield
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function* gen() {
        let d = 0;
        const ok = (++d > 0) && (yield true);
        return [d, ok];
    }
    const g = gen();
    g.next();
    return JSON.stringify(g.next(7).value);
})(), "[1,7]");

;__ce.end(undefined);
