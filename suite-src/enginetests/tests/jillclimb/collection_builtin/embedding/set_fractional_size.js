/*---
description: jillclimb collection_builtin::embedding::set_fractional_size
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = new Set([1]),
  b = {
    size: -0.5,
    has() {
      throw "has";
    },
    keys() {},
  };
let small = a.isSubsetOf(b), rejected = false;
b.size = -1;
try {
  a.isSubsetOf(b);
} catch (e) {
  rejected = e instanceof RangeError;
}
checkEval(small === false && rejected, "true");


;__ce.end(undefined);
