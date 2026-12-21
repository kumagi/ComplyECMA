/*---
description: lumen tests::shared_array_buffer_aliasing
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s=new SharedArrayBuffer(16); var a=new Int32Array(s); var b=new Int32Array(s); a[0]=42; b[0]
;
var s=new SharedArrayBuffer(16); var a=new Int32Array(s); var b=new Int32Array(s); Atomics.store(a,1,99); checkEval(Atomics.load(b,1), "99");
var a=new Int32Array(new SharedArrayBuffer(8)); a[0]=5; checkEval(Atomics.wait(a,0,0), "not-equal");
var a=new Int32Array(new SharedArrayBuffer(8)); checkEval(Atomics.wait(a,0,0,0), "timed-out");
checkEval(Atomics.notify(new Int32Array(new SharedArrayBuffer(8)),0), "0");

;__ce.end(undefined);
