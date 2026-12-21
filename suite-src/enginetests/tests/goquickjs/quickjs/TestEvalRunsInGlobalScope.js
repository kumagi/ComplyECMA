/*---
description: go-quickjs TestEvalRunsInGlobalScope
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
eval("var fromEval = 5"); fromEval
;
checkEval(eval(42), "42");

;__ce.end(undefined);
