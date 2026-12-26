/*---
description: jint GeneratorTests::ShouldNotReevaluateObjectLiteralPropertiesBeforeYield
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function* gen() {
        let i = 0;
        const o = { a: ++i, b: ++i, c: yield ++i };
        return [o, i];
    }
    const g = gen();
    g.next();
    return JSON.stringify(g.next("done").value);
})(), "[{\"a\":1,\"b\":2,\"c\":\"done\"},3]");

;__ce.end(undefined);
