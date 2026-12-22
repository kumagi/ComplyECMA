/*---
description: jillclimb typed_arguments::replacement_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(1, { maxByteLength: 2 }),
  a = new Uint8Array(b, 0, 1),
  err;
try {
  a.with(0, {
    valueOf() {
      b.resize(0);
      return 9;
    },
  });
} catch (e) {
  err = e;
}
checkEval(err instanceof RangeError, "true");


;__ce.end(undefined);
