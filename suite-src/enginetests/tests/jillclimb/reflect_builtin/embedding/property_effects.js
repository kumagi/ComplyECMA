/*---
description: jillclimb reflect_builtin::embedding::property_effects
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Reflect.get(
  {
    get x() {
      return this.y;
    },
  },
  "x",
  { y: 42 },
) === 42, "true");


;__ce.end(undefined);
