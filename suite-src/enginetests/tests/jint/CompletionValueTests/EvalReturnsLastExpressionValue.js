/*---
description: jint CompletionValueTests::EvalReturnsLastExpressionValue
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
eval('1;2;3')
;
checkEval(eval('var a = 1;'), "undefined");

;__ce.end(undefined);
