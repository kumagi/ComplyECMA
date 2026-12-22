/*---
description: jillclimb view_reflect::integrity_levels_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(new ArrayBuffer(0, { maxByteLength: 1 }));
var err;
try {
  Object.seal(a);
} catch (e) {
  err = e;
}
checkEval(err instanceof TypeError && Object.isExtensible(a) && !Object.isSealed(a), "true");


;__ce.end(undefined);
