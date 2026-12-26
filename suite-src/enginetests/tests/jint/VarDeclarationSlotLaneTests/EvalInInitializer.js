/*---
description: jint VarDeclarationSlotLaneTests::EvalInInitializer
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function(){var x=(eval('var x=5'),x+1);return x})(), "6");

;__ce.end(undefined);
