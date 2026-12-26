/*---
description: jint GeneratorTests::ShouldNotReevaluateArrayLiteralElementsBeforeYield
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function* gen() {
        let i = 0;
        const a = [++i, ++i, yield ++i];
        return [a, i];
    }
    const g = gen();
    g.next();
    return JSON.stringify(g.next("done").value);
})(), "[[1,2,\"done\"],3]");

;__ce.end(undefined);
