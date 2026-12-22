/*---
description: jillclimb vm_reference::ordering_11
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let v = 0;
let o = {
  get p() {
    return v;
  },
  set p(n) {
    v = n;
  },
};
o.p = 2;
o.p += 3;
checkEval(v === 5, "true");


;__ce.end(undefined);
