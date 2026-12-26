/*---
description: jint GlobalTests::NumbersParseIntAndParseFloatAreTheGlobalFunctionObjectsThemselves
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Number.parseInt
;
parseInt
;
Number.parseFloat
;
parseFloat
;
checkEval([parseInt.length, Number.parseInt.length, parseFloat.length, Number.parseFloat.length].join(), "2,2,1,1");

;__ce.end(undefined);
