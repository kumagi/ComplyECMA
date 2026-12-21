/*---
description: lumen tests::object_descriptors_coercion
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.getOwnPropertyDescriptors('ab')[0].value
;
checkEval(Object.getOwnPropertySymbols('x').length, "0");

;__ce.end(undefined);
