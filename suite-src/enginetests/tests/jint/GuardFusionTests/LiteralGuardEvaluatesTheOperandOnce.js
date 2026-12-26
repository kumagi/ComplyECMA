/*---
description: jint GuardFusionTests::LiteralGuardEvaluatesTheOperandOnce
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var calls = 0;
function probe(value) { calls++; return value; }
var a = probe(true) === true;
var b = 'x' !== probe('x');
var c = probe(1) === false;
checkEval([a, b, c, calls].join(','), "true,false,false,3");

;__ce.end(undefined);
