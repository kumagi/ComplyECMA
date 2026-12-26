/*---
description: jint AnnexBBlockFunctionTests::AnEvalIntroducedAliasSurvivesADeleteOfTheBindingItCreated
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function(){ eval('var seen = (delete q); { function q(){ return 1; } }'); return seen + ',' + q(); })(), "true,1");

;__ce.end(undefined);
