/*---
description: lumen tests::typedarray_slice_and_subclass_buffer
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Int32Array([1,2,3,4,5]).slice(1,3).join(',')
;
checkEval(new Int32Array([1,2,3,4,5]).slice(-2).join(','), "4,5");
class MyF extends Float32Array {}; var a=new MyF(4); checkEval([typeof a.buffer, a.byteLength, a instanceof Float32Array].join(','), "object,16,true");
class MyU extends Uint8Array {}; var s=new MyU([1,2,3]).slice(1); checkEval([typeof s.buffer, s.join(',')].join('|'), "object|2,3");

;__ce.end(undefined);
