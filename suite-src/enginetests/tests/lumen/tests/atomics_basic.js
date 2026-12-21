/*---
description: lumen tests::atomics_basic
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
typeof Atomics
;
var a=new Int32Array(new SharedArrayBuffer(16)); Atomics.store(a,0,5); checkEval(Atomics.load(a,0), "5");
var a=new Int32Array(4); Atomics.add(a,0,3); checkEval(Atomics.add(a,0,4), "3");
var a=new Int32Array(4); Atomics.add(a,0,3); Atomics.add(a,0,4); checkEval(a[0], "7");
var a=new Int32Array(4); a[0]=8; Atomics.and(a,0,5); checkEval(a[0], "0");
var a=new Int32Array(4); a[0]=1; Atomics.compareExchange(a,0,1,9); checkEval(a[0], "9");
checkEval(Atomics.isLockFree(4), "true");
var a=new BigInt64Array(2); Atomics.store(a,0,7n); checkEval(Atomics.load(a,0), "7");

;__ce.end(undefined);
