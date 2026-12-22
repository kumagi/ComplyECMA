/*---
description: jillclimb reflect_builtin::embedding::frame_bounds
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
let o = {
  get x() {
    n += 1;
    return n < 128 ? Reflect.get(o, "x") : n;
  },
};
checkEval(Reflect.get(o, "x"), "128");


;__ce.end(undefined);
