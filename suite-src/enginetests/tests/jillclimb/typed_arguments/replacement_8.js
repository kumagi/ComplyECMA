/*---
description: jillclimb typed_arguments::replacement_8
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(16, { maxByteLength: 16 });
var a = new BigUint64Array(b), err;
try {
  a.with(0, {
    valueOf: function() {
      b.resize(8);
      return 1n;
    },
  });
} catch (e) {
  err = e;
}
checkEval(err instanceof TypeError && a.length === 1 && a[0] === 0n, "true");


;__ce.end(undefined);
