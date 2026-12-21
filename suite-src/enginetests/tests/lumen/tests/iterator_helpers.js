/*---
description: lumen tests::iterator_helpers
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
[...[1,2,3].values().map(x=>x*2)].join(',')
;
checkEval([1,2,3,4].values().filter(x=>x%2===0).toArray().join(','), "2,4");
checkEval([1,2,3,4,5].values().take(2).toArray().join(','), "1,2");
checkEval([1,2,3,4,5].values().drop(2).toArray().join(','), "3,4,5");
checkEval([1,2,3].values().reduce((a,b)=>a+b,0), "6");
checkEval([1,2,3].values().reduce((a,b)=>a+b), "6");
var s=0; [1,2,3].values().forEach(x=>s+=x); checkEval(s, "6");
checkEval([1,2,3].values().some(x=>x===2), "true");
checkEval([1,2,3].values().every(x=>x>0), "true");
checkEval([1,2,3].values().find(x=>x>1), "2");
typeof Iterator.prototype.map
;
checkEval([1,2,3,4,5].values().filter(x=>x>1).take(2).toArray().join(','), "2,3");

;__ce.end(undefined);
