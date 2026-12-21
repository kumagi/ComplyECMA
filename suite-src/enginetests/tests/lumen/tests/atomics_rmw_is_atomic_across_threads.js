/*---
description: lumen tests::atomics_rmw_is_atomic_across_threads
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var sab = new SharedArrayBuffer(4);
             var i32a = new Int32Array(sab);
             for (var k = 0; k < 1000; k++) Atomics.add(i32a, 0, 1);
             checkEval(Atomics.load(i32a, 0), "1000");

;__ce.end(undefined);
