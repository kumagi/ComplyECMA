/*---
description: lumen tests::global_value_property_descriptors
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var d=Object.getOwnPropertyDescriptor(globalThis,'undefined'); [d.writable,d.enumerable,d.configurable].join(',')
;
var d=Object.getOwnPropertyDescriptor(globalThis,'NaN'); checkEval([d.writable,d.enumerable,d.configurable].join(','), "false,false,false");
var d=Object.getOwnPropertyDescriptor(globalThis,'Infinity'); checkEval([d.writable,d.enumerable,d.configurable].join(','), "false,false,false");
typeof undefined
;
checkEval(Number.isNaN(NaN), "true");

;__ce.end(undefined);
