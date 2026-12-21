/*---
description: lumen tests::missing_methods_batch2
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Symbol('x').description
;
typeof Symbol().description
;
checkEval(Int8Array.of(1,2,3).join(','), "1,2,3");
checkEval(Int8Array.from([4,5,6],x=>x*2).join(','), "8,10,12");
checkEval(Uint8Array.from('123').join(','), "1,2,3");
checkEval(escape('a b+'), "a%20b+");
checkEval(unescape('a%20b%75'), "a bu");
checkEval('a'.localeCompare('b'), "-1");
checkEval((255).toLocaleString(), "255");

;__ce.end(undefined);
