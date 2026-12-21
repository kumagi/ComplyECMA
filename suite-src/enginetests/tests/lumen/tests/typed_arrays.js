/*---
description: lumen tests::typed_arrays
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Int8Array(3); a.length
;
var a = new Int8Array(3); a[0]=5; a[1]=10; checkEval(a[0]+a[1], "15");
var a = new Uint8Array([1,2,3]); checkEval(a.join(','), "1,2,3");
var a = new Int8Array([100]); a[0]=200; checkEval(a[0], "-56");
var a = new Uint8ClampedArray([1]); a[0]=300; checkEval(a[0], "255");
checkEval(new Float64Array([1.5,2.5])[1], "2.5");
checkEval(Int32Array.BYTES_PER_ELEMENT, "4");
var b = new ArrayBuffer(8); checkEval(b.byteLength, "8");
var b = new ArrayBuffer(8); var a = new Int32Array(b); checkEval(a.length, "2");
var a = new Uint8Array([1,2,3,4]); checkEval(a.subarray(1,3).join(','), "2,3");
var a = new Int16Array(3); a.set([7,8],1); checkEval(a.join(','), "0,7,8");
checkEval(new Uint8Array([3,1,2]).map(x=>x*2).join(','), "6,2,4");
checkEval(ArrayBuffer.isView(new Int8Array(1)), "true");
var s=0; new Uint8Array([1,2,3]).forEach(x=>s+=x); checkEval(s, "6");

;__ce.end(undefined);
