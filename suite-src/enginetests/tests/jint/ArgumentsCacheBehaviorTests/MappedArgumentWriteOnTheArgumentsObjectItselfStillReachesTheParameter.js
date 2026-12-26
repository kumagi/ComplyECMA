/*---
description: jint ArgumentsCacheBehaviorTests::MappedArgumentWriteOnTheArgumentsObjectItselfStillReachesTheParameter
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function(y){ arguments[0] = 7; return y; })(1), "7");

;__ce.end(undefined);
