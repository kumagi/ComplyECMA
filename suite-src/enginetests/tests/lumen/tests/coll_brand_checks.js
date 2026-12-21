/*---
description: lumen tests::coll_brand_checks
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s=new Set([1,2]); s.clear(); s.size
;
checkEval([...new Map([[1,2]]).entries()][0].join(','), "1,2");
checkEval([...new Set([3,4]).values()].join(','), "3,4");

;__ce.end(undefined);
