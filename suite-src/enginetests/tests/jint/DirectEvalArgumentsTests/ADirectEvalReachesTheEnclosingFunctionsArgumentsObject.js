/*---
description: jint DirectEvalArgumentsTests::ADirectEvalReachesTheEnclosingFunctionsArgumentsObject
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() { const e = eval; return e('typeof arguments'); } checkEval(f(1, 2), "undefined");

;__ce.end(undefined);
