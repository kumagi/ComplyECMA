/*---
description: jillclimb view_reflect::distinct_receiver_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(1), b = new BigInt64Array(1);
checkEval(Reflect.set(a, 0, "-1", b) && b[0] === -1n
  && !Reflect.set(a, 0, 1, new BigInt64Array(0)) && a[0] === 0, "true");


;__ce.end(undefined);
