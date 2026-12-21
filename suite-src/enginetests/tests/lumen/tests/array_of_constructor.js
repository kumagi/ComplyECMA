/*---
description: lumen tests::array_of_constructor
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Array.of(1,2,3).join(',')
;
checkEval(Array.isArray(Array.of(7)), "true");
function C(n){this.n=n;} var r=Array.of.call(C,'a','b'); checkEval([r instanceof C, r[0], r.length].join(','), "true,a,2");

;__ce.end(undefined);
