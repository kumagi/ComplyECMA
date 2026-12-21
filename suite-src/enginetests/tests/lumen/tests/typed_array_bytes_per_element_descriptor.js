/*---
description: lumen tests::typed_array_bytes_per_element_descriptor
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Int8Array.BYTES_PER_ELEMENT
;
var d=Object.getOwnPropertyDescriptor(Int8Array,'BYTES_PER_ELEMENT'); checkEval(d.writable+','+d.enumerable+','+d.configurable, "false,false,false");
var d=Object.getOwnPropertyDescriptor(Int8Array.prototype,'BYTES_PER_ELEMENT'); checkEval(d.value+','+d.configurable, "1,false");
checkEval(Float64Array.BYTES_PER_ELEMENT, "8");
var d=Object.getOwnPropertyDescriptor(Float64Array,'BYTES_PER_ELEMENT'); checkEval(d.writable+','+d.enumerable+','+d.configurable, "false,false,false");
var d=Object.getOwnPropertyDescriptor(Float64Array.prototype,'BYTES_PER_ELEMENT'); checkEval(d.value+','+d.configurable, "8,false");
checkEval(Uint16Array.BYTES_PER_ELEMENT, "2");
var d=Object.getOwnPropertyDescriptor(Uint16Array,'BYTES_PER_ELEMENT'); checkEval(d.writable+','+d.enumerable+','+d.configurable, "false,false,false");
var d=Object.getOwnPropertyDescriptor(Uint16Array.prototype,'BYTES_PER_ELEMENT'); checkEval(d.value+','+d.configurable, "2,false");

;__ce.end(undefined);
