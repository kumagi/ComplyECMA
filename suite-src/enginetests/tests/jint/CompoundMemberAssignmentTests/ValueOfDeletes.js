/*---
description: jint CompoundMemberAssignmentTests::ValueOfDeletes
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function(){var o={x:{valueOf(){delete o.x;return 2}}};o.x*=3;return o.x})(), "6");

;__ce.end(undefined);
