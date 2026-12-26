/*---
description: jint FixedSlotLexicalBindingTests::ResumingAGeneratorKeepsItsInitializedLexicalSlots
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function* g(n) { let x = n + 1; const c = 10; yield x; yield x + c; }
;
var it = g(1); checkEval(it.next().value + ',' + it.next().value, "2,12");

;__ce.end(undefined);
