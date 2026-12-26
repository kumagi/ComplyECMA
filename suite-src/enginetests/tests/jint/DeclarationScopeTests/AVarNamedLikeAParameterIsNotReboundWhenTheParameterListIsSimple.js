/*---
description: jint DeclarationScopeTests::AVarNamedLikeAParameterIsNotReboundWhenTheParameterListIsSimple
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(a) { var a; return a; } checkEval(f(1), "1");

;__ce.end(undefined);
