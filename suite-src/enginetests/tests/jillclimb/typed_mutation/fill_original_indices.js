/*---
description: jillclimb typed_mutation::fill_original_indices
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let b = new ArrayBuffer(5, { maxByteLength: 8 }),
  a = new Uint8Array(b),
  order = "";
function arg(k, n, size) {
  return {
    valueOf() {
      order += k;
      b.resize(size);
      return n;
    },
  };
}
let result = a.fill(arg("v", 9, 8), arg("s", -3, 4), arg("e", 5, 3));
checkEval(result === a && a[1] === 0 && a[2] === 9 && order === "vse", "true");


;__ce.end(undefined);
