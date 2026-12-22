/*---
description: jillclimb typed_arguments::replacement_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(0, { maxByteLength: 2 }), a = new Uint8Array(b), err;
var v = {
  valueOf() {
    b.resize(2);
    return 9;
  },
};
var r = a.with(-0.5, v);
b.resize(0);
try {
  a.with(-1, v);
} catch (e) {
  err = e;
}
checkEval(r.length === 0 && err instanceof RangeError && a.length === 2, "true");


;__ce.end(undefined);
