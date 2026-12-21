/*---
description: lumen tests::atomics_index_and_ops
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var ta=new Int32Array(new SharedArrayBuffer(8)); Atomics.store(ta,0,42); Atomics.load(ta,0)
;
var ta=new Int32Array(new SharedArrayBuffer(8)); Atomics.store(ta,1.9,7); checkEval(Atomics.load(ta,1), "7");
var ta=new Int32Array(new SharedArrayBuffer(8)); ta[0]=5; Atomics.add(ta,0,3); checkEval(ta[0], "8");

;__ce.end(undefined);
