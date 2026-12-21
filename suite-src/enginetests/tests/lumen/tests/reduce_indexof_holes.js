/*---
description: lumen tests::reduce_indexof_holes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
[1,,3].reduce((a,b)=>a+b)
;
checkEval([1,,3].reduce((a,b)=>a+b,0), "4");
checkEval([,,5].reduce((a,b)=>a+b), "5");
checkEval([1,2,3,2].indexOf(2), "1");
checkEval([1,2,3,2].indexOf(2,2), "3");
checkEval([1,2,3].indexOf(9), "-1");
checkEval(['a','b','c'].indexOf('c',-1), "2");

;__ce.end(undefined);
