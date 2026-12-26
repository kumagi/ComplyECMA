/*---
description: jint EvalTests::SloppyDirectEvalStillLeaksVarsToCaller
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
eval('var sloppyLeak = 5;');
;
checkEval(sloppyLeak, "5");

;__ce.end(undefined);
