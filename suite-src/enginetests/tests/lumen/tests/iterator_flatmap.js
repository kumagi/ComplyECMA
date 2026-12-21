/*---
description: lumen tests::iterator_flatmap
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
[1,2,3].values().flatMap(x=>[x,x*10]).toArray().join(',')
;
checkEval([1,2].values().flatMap(x=>[x]).toArray().join(','), "1,2");
checkEval(['a','b'].values().flatMap(s=>[s]).toArray().join(','), "a,b");
checkEval([1,2,3].values().flatMap(x=>[]).toArray().length, "0");
typeof Iterator.prototype.flatMap
;
var c=0;[1,2].values().flatMap((x,i)=>{c=i;return[x]}).toArray();checkEval(c, "1");

;__ce.end(undefined);
