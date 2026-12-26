/*---
description: jint CompoundMemberAssignmentTests::FreezeInRhs
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function(){var o={x:1};o.x+=(Object.freeze(o),5);return o.x})(), "1");

;__ce.end(undefined);
