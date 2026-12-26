/*---
description: jint DeclarationScopeTests::AVarNamedLikeAParameterIsReboundInTheBodyWhenParametersHaveExpressions
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(a = 1, g = () => a) { var a = 2; return g() + ',' + a; } checkEval(f(), "1,2");

;__ce.end(undefined);
