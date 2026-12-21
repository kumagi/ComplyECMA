/*---
description: lumen tests::collection_brand_check
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var m=new Map(); m.set('a',1); m.get('a')
;
checkEval(new Set([1,2,2]).size, "2");

;__ce.end(undefined);
