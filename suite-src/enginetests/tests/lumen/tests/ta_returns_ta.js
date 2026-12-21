/*---
description: lumen tests::ta_returns_ta
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Int8Array([1,2,3]).map(x=>x*2).constructor.name
;
checkEval(new Int8Array([1,2,3]).map(x=>x*2).join(','), "2,4,6");
checkEval(new Uint8Array([1,2,3,4]).filter(x=>x%2===0).join(','), "2,4");
checkEval(new Int16Array([1,2,3]).slice(1).constructor.name, "Int16Array");
checkEval(new Int8Array([1,2,3]).slice(1).join(','), "2,3");
checkEval(new Float64Array([1.5,2.5]).map(x=>x).join(','), "1.5,2.5");
checkEval(new Int8Array([3,1,2]).toSorted().constructor.name, "Int8Array");

;__ce.end(undefined);
