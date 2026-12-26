/*---
description: jint CompoundMemberAssignmentTests::NegativeZero
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function(){var o={x:0};o.x*=-5;return Object.is(o.x,-0)})(), "true");

;__ce.end(undefined);
