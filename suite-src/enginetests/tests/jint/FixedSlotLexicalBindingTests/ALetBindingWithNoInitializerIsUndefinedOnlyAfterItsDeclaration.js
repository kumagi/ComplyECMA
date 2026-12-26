/*---
description: jint FixedSlotLexicalBindingTests::ALetBindingWithNoInitializerIsUndefinedOnlyAfterItsDeclaration
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function before(a) { var seen = x; let x; return seen; }
;
function after(a) { let x; return x === undefined; }
;
checkEval((function () { try { before(1); } catch (e) { return e instanceof ReferenceError; } })(), "true");
checkEval(after(1), "true");

;__ce.end(undefined);
