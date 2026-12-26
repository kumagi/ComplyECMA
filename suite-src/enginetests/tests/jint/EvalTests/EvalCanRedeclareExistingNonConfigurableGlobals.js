/*---
description: jint EvalTests::EvalCanRedeclareExistingNonConfigurableGlobals
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
eval('var undefined;'); eval('var NaN;'); eval('var Infinity;');
;
checkEval(typeof undefined, "undefined");

;__ce.end(undefined);
