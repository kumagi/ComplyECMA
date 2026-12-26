/*---
description: jint FixedSlotLexicalBindingTests::ReadingAConstBindingBeforeItsDeclarationThrowsReferenceError
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(a) { var seen = c; const c = a; return seen; }
;
checkEval((function () { try { f(1); } catch (e) { return e instanceof ReferenceError; } })(), "true");

;__ce.end(undefined);
