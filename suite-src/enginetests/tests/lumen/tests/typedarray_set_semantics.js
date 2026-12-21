/*---
description: lumen tests::typedarray_set_semantics
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a=new Int32Array([1,2,3,4]); a.set(a.subarray(0,3),1); a.join(',')
;
var a=new Uint8Array(3); a.set('12'); checkEval(a.join(','), "1,2,0");
var a=new Uint8ClampedArray(3); a.set([0.5,1.5,2.5]); checkEval(a.join(','), "0,2,2");

;__ce.end(undefined);
