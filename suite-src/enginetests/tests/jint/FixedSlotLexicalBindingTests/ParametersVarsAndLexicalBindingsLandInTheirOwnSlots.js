/*---
description: jint FixedSlotLexicalBindingTests::ParametersVarsAndLexicalBindingsLandInTheirOwnSlots
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function mix(a, b) { var v = a; let l = b; const c = a + b; v = v + l + c; return [a, b, v, l, c].join(','); }
;
checkEval(mix(1, 2), "1,2,6,2,3");

;__ce.end(undefined);
