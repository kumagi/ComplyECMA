/*---
description: jint DeclarationScopeTests::AnnexBStillHoistsABlockFunctionWhoseNameIsFree
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () { { function g() { return 'hoisted'; } } return typeof g === 'function' ? g() : 'not hoisted'; })(), "hoisted");

;__ce.end(undefined);
