/*---
description: jint GeneratorTests::ShouldNotReevaluateBinaryLeftOperandAfterYield
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function* gen() {
        let d = 0;
        const sum = (++d) + (yield 10);
        return [d, sum];
    }
    const g = gen();
    g.next();              // yields 10
    return JSON.stringify(g.next(5).value);  // resume with 5 → sum = 1 + 5 = 6
})(), "[1,6]");

;__ce.end(undefined);
