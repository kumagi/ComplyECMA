/*---
description: jint CompoundMemberAssignmentTests::KeyConvertedOnce
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function(){var n=0,o={x:1};o[{toString(){n++;return 'x'}}]+=1;return n+','+o.x})(), "1,2");

;__ce.end(undefined);
