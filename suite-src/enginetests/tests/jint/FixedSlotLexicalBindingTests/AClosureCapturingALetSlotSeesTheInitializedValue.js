/*---
description: jint FixedSlotLexicalBindingTests::AClosureCapturingALetSlotSeesTheInitializedValue
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function make(a) { let x = a * 2; const tag = 'v'; return function () { return tag + x; }; }
;
checkEval(make(21)(), "v42");
var f1 = make(1), f2 = make(2); checkEval(f1() + ',' + f2(), "v2,v4");

;__ce.end(undefined);
