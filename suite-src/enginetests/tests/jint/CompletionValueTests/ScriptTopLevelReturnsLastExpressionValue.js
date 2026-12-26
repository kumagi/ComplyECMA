/*---
description: jint CompletionValueTests::ScriptTopLevelReturnsLastExpressionValue
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
1; 2;
;
var x = 1; x + 2;
;
var y = 0.25; checkEval(y + 0.25, "0.5");

;__ce.end(undefined);
