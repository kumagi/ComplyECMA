/*---
description: jint GeneratorTests::ShouldRaiseAdditionChainSymbolCoercionErrorBeforeLaterOperandSideEffects
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function* gen() {
        var log = [];
        try { ("x" + Symbol.iterator + (log.push(1), "y")); } catch (e) { }
        yield log.length;
    }
    var insideGenerator = gen().next().value;

    var log = [];
    try { ("x" + Symbol.iterator + (log.push(1), "y")); } catch (e) { }
    return JSON.stringify([insideGenerator, log.length]);
})(), "[0,0]");

;__ce.end(undefined);
