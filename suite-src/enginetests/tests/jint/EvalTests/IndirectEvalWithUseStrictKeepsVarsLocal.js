/*---
description: jint EvalTests::IndirectEvalWithUseStrictKeepsVarsLocal
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var ivResult; (0, eval)("'use strict'; var iv = 3; ivResult = iv;");
;
checkEval(ivResult, "3");
checkEval(typeof iv, "undefined");

;__ce.end(undefined);
