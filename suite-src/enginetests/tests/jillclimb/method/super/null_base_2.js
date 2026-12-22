/*---
description: jillclimb method::super::null_base_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0,
  key = {
    toString() {
      n++;
      return "x";
    },
  };
let o = {
  __proto__: { x: 1 },
  f() {
    try {
      delete super[key];
    } catch (e) {
      return e.name === "ReferenceError";
    }
  },
};
checkEval(o.f() && n === 0 && o.x === 1, "true");


;__ce.end(undefined);
