/*---
description: jint GuardFusionTests::LooseGuardEvaluatesOnlyInterestingOperandOnce
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var calls = 0;
function probe() { calls++; return undefined; }
var a = probe() == null;   // true, calls once
var b = null == probe();   // true, calls again
var c = probe() != null;   // false, calls again
checkEval([a, b, c, calls].join(','), "true,true,false,3");

;__ce.end(undefined);
