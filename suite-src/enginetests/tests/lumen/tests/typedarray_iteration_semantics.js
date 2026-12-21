/*---
description: lumen tests::typedarray_iteration_semantics
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a=new Float64Array([1,2,3]); Reflect.set(a,1,9); a[1]
;
var a=new Int32Array([5,6,7]); var seen=[]; a.forEach(function(v,idx){ if(idx===0)a[1]=42; seen.push(v);}); checkEval(seen.join(','), "5,42,7");
var b=new ArrayBuffer(16,{maxByteLength:16}); var a=new Int32Array(b); a.fill(1); var seen=[]; a.forEach(function(v,idx){ if(idx===1)b.resize(4); seen.push(v);}); checkEval(seen.map(String).join(','), "1,1,undefined,undefined");
checkEval(new Uint8Array([1,2,3]).includes(2), "true");
checkEval(new Uint8Array([1,2,3]).indexOf(2), "1");
checkEval(new Uint8Array([1,2,3,2]).lastIndexOf(2), "3");

;__ce.end(undefined);
