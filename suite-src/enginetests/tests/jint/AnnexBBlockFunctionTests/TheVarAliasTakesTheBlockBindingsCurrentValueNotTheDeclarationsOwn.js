/*---
description: jint AnnexBBlockFunctionTests::TheVarAliasTakesTheBlockBindingsCurrentValueNotTheDeclarationsOwn
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
(function(){ { function f(){ return 1; } function f(){ return 2; } } return f(); })()
;
checkEval((function(){ var seen = []; { seen.push(f()); function f(){ return 1; } seen.push(f()); function f(){ return 2; } seen.push(f()); } seen.push(f()); return seen.join(','); })(), "2,2,2,2");

;__ce.end(undefined);
