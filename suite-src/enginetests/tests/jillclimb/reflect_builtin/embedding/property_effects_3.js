/*---
description: jillclimb reflect_builtin::embedding::property_effects_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let r = {};
checkEval(Reflect.set(
  {
    set x(v) {
      this.y = v;
    },
  },
  "x",
  13,
  r,
) && r.y === 13, "true");


;__ce.end(undefined);
