/*---
description: lumen tests::array_buffer_slice_and_transfer_detach
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s=new ArrayBuffer(4); var d=s.transfer(5); s.byteLength+','+d.byteLength
;
var s=new ArrayBuffer(4); s.transfer(); try{s.slice();'no'}catch(e){e.constructor.name}
;
try{ArrayBuffer.prototype.slice.call({});'no'}catch(e){e.constructor.name}
;
var b=new ArrayBuffer(4); new Uint8Array(b).set([1,2,3,4]); checkEval([...new Uint8Array(b.slice(1,3))].join(','), "2,3");

;__ce.end(undefined);
