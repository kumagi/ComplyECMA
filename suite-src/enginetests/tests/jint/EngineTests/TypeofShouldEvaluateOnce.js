/*---
description: jint EngineTests::TypeofShouldEvaluateOnce
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

                let res = 0;
                const fn = () => res++;
                typeof fn();
                checkEval(res, "1");
                

;__ce.end(undefined);
