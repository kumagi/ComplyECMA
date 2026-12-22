/*---
description: jillclimb object_builtin::embedding::nested_getters
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0,
  o = {
    get x() {
      n += 1;
      try {
        return n < 64 ? Object.values(o)[0] + 1 : 1;
      } catch (e) {
        return 0;
      }
    },
  };
checkEval(Object.values(o)[0], "64");


;__ce.end(undefined);
