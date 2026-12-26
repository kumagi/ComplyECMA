/*---
description: jint CompoundMemberAssignmentTests::DeleteInRhs
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function(){var o={x:1,y:2};o.x+=(delete o.x,5);return o.x+','+Object.keys(o)})(), "6,y,x");

;__ce.end(undefined);
