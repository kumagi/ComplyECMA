/*---
description: jint FixedSlotLexicalBindingTests::ALexicalDeclarationDoesNotDisqualifyTheFixedSlotFastPath
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function withLet(a) { let x = a; const y = 1; return x + y; }
;
checkEval(withLet(41), "42");

;__ce.end(undefined);
