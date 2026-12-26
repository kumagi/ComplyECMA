/*---
description: jint ArgumentsCacheBehaviorTests::MappedArgumentWriteThroughAnotherReceiverDoesNotReachTheParameter
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function(y){ var x = Object.create(arguments); x[0] = 3; return x[0] + ',' + y + ',' + arguments[0]; })(1), "3,1,1");

;__ce.end(undefined);
