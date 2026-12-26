/*---
description: jint AnnexBBlockFunctionTests::ACaseClauseFunctionGetsTheAliasWhenItsClauseIsReached
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
(function(){ var probe = function(){ return typeof f; }; var seen; switch (1) { case 1: seen = probe(); case 2: function f(){} } return seen + ',' + probe(); })()
;
checkEval((function(){ var probe = function(){ return typeof f; }; switch (1) { case 1: break; case 2: function f(){} } return probe(); })(), "undefined");

;__ce.end(undefined);
