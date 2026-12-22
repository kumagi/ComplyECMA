/*---
description: jillclimb typed_slice::overlap_and_nan_bits_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var bits = new Uint32Array([0x7fa00007]);
var r = new Float32Array(bits.buffer).slice();
checkEval(new Uint32Array(r.buffer)[0] === 0x7fa00007, "true");


;__ce.end(undefined);
