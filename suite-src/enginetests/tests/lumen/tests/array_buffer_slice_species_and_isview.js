/*---
description: lumen tests::array_buffer_slice_species_and_isview
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b=new ArrayBuffer(4); b.constructor={[Symbol.species]:5}; try{b.slice();'no'}catch(e){e.constructor.name}
;
var b=new ArrayBuffer(4); b.constructor={[Symbol.species]:function(){}}; try{b.slice();'no'}catch(e){e.constructor.name}
;
var b=new ArrayBuffer(4); var C=function(n){return new ArrayBuffer(n)}; C[Symbol.species]=C; b.constructor=C; checkEval(b.slice(0,2).byteLength, "2");
checkEval(ArrayBuffer.isView(new DataView(new ArrayBuffer(8))), "true");
checkEval(ArrayBuffer.isView(new Int8Array(4))+','+ArrayBuffer.isView({}), "true,false");

;__ce.end(undefined);
