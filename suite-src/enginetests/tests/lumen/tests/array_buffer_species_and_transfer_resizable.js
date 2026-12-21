/*---
description: lumen tests::array_buffer_species_and_transfer_resizable
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
ArrayBuffer[Symbol.species]===ArrayBuffer
;
var b=new ArrayBuffer(4,{maxByteLength:8}); checkEval(b.transfer(6).resizable, "true");
var b=new ArrayBuffer(4,{maxByteLength:8}); checkEval(b.transferToFixedLength(6).resizable, "false");
var b=new ArrayBuffer(4); checkEval(b.transfer().resizable, "false");

;__ce.end(undefined);
