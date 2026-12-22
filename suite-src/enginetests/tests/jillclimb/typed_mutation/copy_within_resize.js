/*---
description: jillclimb typed_mutation::copy_within_resize
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let b = new ArrayBuffer(5, { maxByteLength: 8 }),
  a = new Uint8Array(b),
  order = "";
a.set([2, 4, 6, 8, 10]);
function arg(k, n, size) {
  return {
    valueOf() {
      order += k;
      b.resize(size);
      return n;
    },
  };
}
let r = a.copyWithin(arg("t", -4, 6), arg("s", 0, 6), arg("e", 5, 3));
checkEval(r === a && a[1] === 2 && a[2] === 4 && order === "tse", "true");


;__ce.end(undefined);
