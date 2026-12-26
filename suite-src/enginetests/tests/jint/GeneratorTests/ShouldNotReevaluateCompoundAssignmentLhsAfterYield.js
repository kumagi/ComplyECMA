/*---
description: jint GeneratorTests::ShouldNotReevaluateCompoundAssignmentLhsAfterYield
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function* gen() {
        const obj = { 0: 0 };
        let i = -1;
        obj[++i] += yield;
        return [obj, i];
    }
    const g = gen();
    g.next();
    return JSON.stringify(g.next(5).value);
})(), "[{\"0\":5},0]");

;__ce.end(undefined);
