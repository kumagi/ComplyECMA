/*---
description: jillclimb typed_arguments::replacement_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(8, { maxByteLength: 16 }), a = new BigInt64Array(b);
a[0] = 7n;
var r = a.with(1, {
  valueOf() {
    b.resize(16);
    return 9n;
  },
});
checkEval(r.length === 1 && r[0] === 7n && a[0] === 7n && a[1] === 0n, "true");


;__ce.end(undefined);
