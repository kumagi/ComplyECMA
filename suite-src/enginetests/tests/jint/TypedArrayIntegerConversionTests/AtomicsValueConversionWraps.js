/*---
description: jint TypedArrayIntegerConversionTests::AtomicsValueConversionWraps
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const sab = new Int32Array(new SharedArrayBuffer(16));
Atomics.store(sab, 0, 1e20);
Atomics.add(sab, 1, 1e20);
Atomics.exchange(sab, 2, -1e20);
const u8 = new Uint8Array(new SharedArrayBuffer(2));
Atomics.store(u8, 0, 1e20 + 2 ** 20);
Atomics.sub(u8, 1, -1e20);
checkEval(Array.from(sab).join(',') + ';' + Array.from(u8).join(','), "1661992960,1661992960,-1661992960,0;0,0");

;__ce.end(undefined);
