/*---
description: jillclimb atomics::shared_memory::sharing_code_does_not_share_storage
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = new Int32Array(new SharedArrayBuffer(4));
for (let i = 0; i < 127; ++i) {
  if (Atomics.add(a, 0, 1) !== i) throw i;
}
checkEval(Atomics.load(a, 0), "127");


;__ce.end(undefined);
