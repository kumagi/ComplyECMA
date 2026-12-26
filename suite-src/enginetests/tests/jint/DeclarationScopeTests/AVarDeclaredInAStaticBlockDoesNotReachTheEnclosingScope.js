/*---
description: jint DeclarationScopeTests::AVarDeclaredInAStaticBlockDoesNotReachTheEnclosingScope
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class C { static { var sv = 1; } } Object.getOwnPropertyNames(globalThis).indexOf('sv') >= 0;
;
checkEval(typeof sv, "undefined");

;__ce.end(undefined);
