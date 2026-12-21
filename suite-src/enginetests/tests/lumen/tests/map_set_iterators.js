/*---
description: lumen tests::map_set_iterators
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var m=new Map([['a',1],['b',2]]); [...m.entries()].map(e=>e.join(':')).join(',')
;
var s=new Set([1,2,3]); checkEval([...s.values()].join(','), "1,2,3");
var m=new Map(); checkEval(m.entries()[Symbol.toStringTag], "Map Iterator");
var s=new Set(); checkEval(s.values()[Symbol.toStringTag], "Set Iterator");
var it=new Map().entries(); try{it.next.call({});'no'}catch(e){e.constructor.name}
;
var m=new Map([[0,0]]); var out=[]; for(var[k]of m){out.push(k); if(k<3)m.set(k+1,0);} checkEval(out.join(','), "0,1,2,3");

;__ce.end(undefined);
