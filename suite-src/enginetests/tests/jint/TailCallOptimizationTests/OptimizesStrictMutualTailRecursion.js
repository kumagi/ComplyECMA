/*---
description: jint TailCallOptimizationTests::OptimizesStrictMutualTailRecursion
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
"use strict";
function even(n) {
    return n === 0 || odd(n - 1);
}
function odd(n) {
    return n !== 0 && even(n - 1);
}
checkEval(even(10_000), "true");

;__ce.end(undefined);
