/*---
description: jint CompoundMemberAssignmentTests::ArrayTruncated
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function(){var a=[1,2,3];a[2]+=(a.length=1,5);return a.length+','+a[2]})(), "3,8");

;__ce.end(undefined);
