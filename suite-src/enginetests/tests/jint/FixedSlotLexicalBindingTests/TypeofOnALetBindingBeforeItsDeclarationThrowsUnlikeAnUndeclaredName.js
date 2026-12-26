/*---
description: jint FixedSlotLexicalBindingTests::TypeofOnALetBindingBeforeItsDeclarationThrowsUnlikeAnUndeclaredName
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(a) { var t = typeof x; let x = a; return t; }
;
checkEval((function () { try { f(1); } catch (e) { return e instanceof ReferenceError; } })(), "true");
checkEval(typeof neverDeclaredAnywhere, "undefined");

;__ce.end(undefined);
