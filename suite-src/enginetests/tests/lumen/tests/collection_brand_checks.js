/*---
description: lumen tests::collection_brand_checks
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var m=new Map(); m.set(1,2); m.get(1)
;
var s=new Set([1,2,3]); checkEval(s.union(new Set([3,4])).size, "4");

;__ce.end(undefined);
