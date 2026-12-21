/*---
description: lumen tests::objects_and_prototypes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function P(x){ this.x = x; } P.prototype.get = function(){ return this.x; }; new P(42).get()
;
const a = [3,1,2]; a.push(4); checkEval(a.length, "4");
checkEval([1,2,3].map(x => x*2).join(','), "2,4,6");
checkEval([1,2,3,4].filter(x => x%2===0).reduce((a,b)=>a+b,0), "6");

;__ce.end(undefined);
