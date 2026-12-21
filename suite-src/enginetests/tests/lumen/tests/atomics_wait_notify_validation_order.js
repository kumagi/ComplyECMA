/*---
description: lumen tests::atomics_wait_notify_validation_order
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var poison={valueOf(){throw new Error('x')}}; try{Atomics.notify(new Float64Array(4), poison);'no'}catch(e){e.constructor.name}
;
try{Atomics.notify(new Int8Array(4), 0);'no'}catch(e){e.constructor.name}
;
checkEval((0, eval)("try{Atomics.wait(new Int32Array(4), 0, 0);'no'}catch(e){e.constructor.name}"), "TypeError");

;__ce.end(undefined);
