/*---
description: lumen tests::typedarray_from_of_validation
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Int8Array.from([1,2,3]).join(',')
;
checkEval(Int8Array.of(4,5,6).join(','), "4,5,6");
checkEval(Uint8Array.from([1,2,3], x=>x*2).join(','), "2,4,6");

;__ce.end(undefined);
