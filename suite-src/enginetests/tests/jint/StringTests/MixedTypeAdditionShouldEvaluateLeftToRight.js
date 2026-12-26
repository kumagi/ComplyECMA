/*---
description: jint StringTests::MixedTypeAdditionShouldEvaluateLeftToRight
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
2.0 + 3.0 + 'm'
;
checkEval(2 + 3 + 'm', "5m");
checkEval(2.0 + 3.0 + 'm' + 'x', "5mx");
checkEval(1 + 2 + 3 + '4', "64");
checkEval('m' + 2 + 3, "m23");
checkEval(2 + 'm' + 3, "2m3");

;__ce.end(undefined);
