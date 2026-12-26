/*---
description: jint ArgumentsCacheBehaviorTests::LogicalAndCompoundAssignmentToArgumentsReassignsAndReturnsRhs
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function(){ function f(){ var y = (arguments &&= 99); return y; } return f(11, 22); })(), "99");

;__ce.end(undefined);
