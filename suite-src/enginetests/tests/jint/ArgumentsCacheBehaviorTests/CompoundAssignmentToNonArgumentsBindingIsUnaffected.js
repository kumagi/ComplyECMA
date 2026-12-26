/*---
description: jint ArgumentsCacheBehaviorTests::CompoundAssignmentToNonArgumentsBindingIsUnaffected
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function(){ var x; x ??= 7; var a = 3; a += 1; var b = 0; b ||= 5; var c = 1; c &&= 8; return x+','+a+','+b+','+c; })(), "7,4,5,8");

;__ce.end(undefined);
