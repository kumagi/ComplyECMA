/*---
description: jillclimb array_join::public::join_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = [1, 2];
let sep = {
  toString: function() {
    a[0] = 3;
    a[2] = 4;
    return "-";
  },
};
checkEval(a.join(sep) === "3-2" && a.length === 3, "true");


;__ce.end(undefined);
