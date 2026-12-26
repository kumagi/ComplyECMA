/*---
description: jint GeneratorTests::ShouldNotReevaluateMemberObjectAcrossPropertyYield
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function* gen() {
        let calls = 0;
        const obj = { val: 1 };
        const get = () => (calls++, obj);
        const v = get()[yield "wait"];
        return [v, calls];
    }
    const g = gen();
    g.next();
    return JSON.stringify(g.next("val").value);
})(), "[1,1]");

;__ce.end(undefined);
