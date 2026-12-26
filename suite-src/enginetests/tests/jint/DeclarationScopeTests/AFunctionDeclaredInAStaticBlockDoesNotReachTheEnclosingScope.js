/*---
description: jint DeclarationScopeTests::AFunctionDeclaredInAStaticBlockDoesNotReachTheEnclosingScope
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class C { static { function f() {} } } checkEval(typeof f, "undefined");

;__ce.end(undefined);
