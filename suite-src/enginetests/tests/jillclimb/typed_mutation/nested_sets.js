/*---
description: jillclimb typed_mutation::nested_sets
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = new Uint8Array(1), n = 120;
let src = {
  length: 1,
  get 0() {
    if (--n > 0) a.set(src);
    return a[0] + 1;
  },
};
a.set(src);
checkEval(a[0] === 120, "true");


;__ce.end(undefined);
