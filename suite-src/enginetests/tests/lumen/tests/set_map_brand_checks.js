/*---
description: lumen tests::set_map_brand_checks
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
try{Set.prototype.forEach.call(new Map(),()=>{});'no'}catch(e){e.constructor.name}
;
try{Set.prototype.clear.call(new Map());'no'}catch(e){e.constructor.name}
;
try{Set.prototype.union.call(new Map(),new Set());'no'}catch(e){e.constructor.name}
;
try{Map.prototype.entries.call(new Set());'no'}catch(e){e.constructor.name}
;
var s=new Set([1,2]); var n=0; s.forEach(v=>n+=v); checkEval(n, "3");
checkEval([...new Set([1,2]).union(new Set([2,3]))].join(','), "1,2,3");

;__ce.end(undefined);
