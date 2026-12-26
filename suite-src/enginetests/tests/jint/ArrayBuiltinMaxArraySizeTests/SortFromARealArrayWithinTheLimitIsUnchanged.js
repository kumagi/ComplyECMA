/*---
description: jint ArrayBuiltinMaxArraySizeTests::SortFromARealArrayWithinTheLimitIsUnchanged
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
[3, 1, 2, 0].sort().join()
;
checkEval([3, 1, 2, 0].toSorted().join(), "0,1,2,3");

;__ce.end(undefined);
