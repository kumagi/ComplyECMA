/*---
description: jint CompoundMemberAssignmentTests::IndexChanged
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function(){var a=[1,2],i=0;a[i]+=(i=1,5);return a.join()})(), "6,2");

;__ce.end(undefined);
