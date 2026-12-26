/*---
description: jint AnnexBBlockFunctionTests::TheVarAliasIsUndefinedUntilTheDeclarationIsEvaluated
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function(){ var probe = function(){ return typeof f; }; var seen; { seen = probe(); function f(){} } return seen + ',' + probe(); })(), "undefined,function");

;__ce.end(undefined);
