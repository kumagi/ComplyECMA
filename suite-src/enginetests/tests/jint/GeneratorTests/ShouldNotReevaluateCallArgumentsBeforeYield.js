/*---
description: jint GeneratorTests::ShouldNotReevaluateCallArgumentsBeforeYield
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function* gen() {
        let i = 0;
        const foo = (a, b, c) => [a, b, c];
        const r = foo(++i, ++i, yield ++i);
        return [r, i];
    }
    const g = gen();
    g.next();                          // yields 3
    return JSON.stringify(g.next("done").value);
})(), "[[1,2,\"done\"],3]");

;__ce.end(undefined);
