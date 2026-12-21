/*---
description: lumen tests::sort_comparator_validation
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
[3,1,2].sort().join(',')
;
checkEval([3,1,2].sort((a,b)=>a-b).join(','), "1,2,3");
checkEval([3,1,2].sort(undefined).join(','), "1,2,3");

;__ce.end(undefined);
