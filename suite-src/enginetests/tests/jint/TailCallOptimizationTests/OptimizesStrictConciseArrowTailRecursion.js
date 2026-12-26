/*---
description: jint TailCallOptimizationTests::OptimizesStrictConciseArrowTailRecursion
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
"use strict";
let count;
count = n => n === 0 ? 0 : count(n - 1);
checkEval(count(10_000), "0");

;__ce.end(undefined);
