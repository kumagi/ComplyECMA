/*---
description: lumen tests::array_methods
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
[1,2,3,4].find(x=>x>2)
;
checkEval([1,2,3,4].findIndex(x=>x>2), "2");
checkEval([1,2,3].some(x=>x>2), "true");
checkEval([1,2,3].every(x=>x>0), "true");
checkEval([3,1,2].sort().join(','), "1,2,3");
checkEval([3,1,2,10].sort((a,b)=>a-b).join(','), "1,2,3,10");
checkEval([1,2,3].at(-1), "3");
checkEval([1,[2,[3]]].flat(2).join(','), "1,2,3");
checkEval([1,2,3].flatMap(x=>[x,x]).join(','), "1,1,2,2,3,3");
var a=[1,2,3,4]; a.splice(1,2,'x'); checkEval(a.join(','), "1,x,4");
checkEval([1,2,3].fill(0,1).join(','), "1,0,0");
checkEval(Array.from('abc').join(','), "a,b,c");
checkEval(Array.from([1,2,3], x=>x*2).join(','), "2,4,6");
checkEval(Array.from({length:3, 0:'a',1:'b',2:'c'}).join(','), "a,b,c");

;__ce.end(undefined);
