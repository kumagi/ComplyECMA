/*---
description: jint ArgumentsCacheBehaviorTests::MappedArgumentWriteThroughAReflectSetReceiverDoesNotReachTheParameter
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function(y){ var t = {}; Reflect.set(arguments, 0, 5, t); return t[0] + ',' + y; })(1), "5,1");

;__ce.end(undefined);
