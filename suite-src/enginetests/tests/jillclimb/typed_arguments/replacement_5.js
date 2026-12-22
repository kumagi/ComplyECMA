/*---
description: jillclimb typed_arguments::replacement_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const b = new ArrayBuffer(16, { maxByteLength: 24 }), a = new BigInt64Array(b);
a[0] = 11n;
a[1] = 12n;
const r = a.with(-2.9, {
  valueOf() {
    b.resize(24);
    return 42n;
  },
});
checkEval(r.length === 2 && r[0] === 42n && r[1] === 12n && a.length === 3
  && a[0] === 11n, "true");


;__ce.end(undefined);
