/*---
description: jint GeneratorTests::ShouldPreserveSwitchLexicalBindingAfterYieldInsideCase
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function* gen() {
        switch (1) {
            case 1:
                let x = 1;
                yield;
                return x;
            default:
                return 0;
        }
    }
    const g = gen();
    g.next();
    return g.next().value;
})(), "1");

;__ce.end(undefined);
