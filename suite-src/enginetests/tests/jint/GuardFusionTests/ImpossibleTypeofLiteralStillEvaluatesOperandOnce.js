/*---
description: jint GuardFusionTests::ImpossibleTypeofLiteralStillEvaluatesOperandOnce
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var calls = 0;
function probe() { calls++; return 'x'; }
var matched = typeof probe() === 'bogus';
checkEval([matched, calls].join(','), "false,1");

;__ce.end(undefined);
