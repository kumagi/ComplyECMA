/*---
description: jillclimb method::super::computed_order_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = 0;
let old = {
  set x(v) {
    log = log * 10 + v;
  },
};
let key = {
  toString() {
    log = log * 10 + 3;
    return "x";
  },
};
let o = {
  __proto__: old,
  f() {
    return super[(log = 1, key)] =
      (log = 12, Object.setPrototypeOf(o, null), 4);
  },
};
checkEval(o.f() === 4 && log === 1234, "true");


;__ce.end(undefined);
