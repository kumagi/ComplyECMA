/*---
description: lumen tests::function_apply_dense_and_observable_fallbacks
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Math.max.apply(null,[3,7,4])
;
var hits=0,a=[1,2];Object.defineProperty(a,'1',{get(){hits++;return 9}});checkEval(Math.max.apply(null,a)+','+hits, "9,1");
Array.prototype[1]=8;checkEval(Math.max.apply(null,[3,,4]), "8");
function f(a){arguments[0]=9;return Math.max.apply(null,arguments)+','+a}checkEval(f(1), "9,9");

;__ce.end(undefined);
