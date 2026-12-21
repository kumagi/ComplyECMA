/*---
description: lumen tests::array_reduce_right_holes_and_callable
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
[1,2,3].reduceRight((a,b)=>a+'-'+b)
;
var c=0; [1,,3].reduceRight((a,b)=>{c++;return a;}, 0); checkEval(c, "2");

;__ce.end(undefined);
