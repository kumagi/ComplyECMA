/*---
description: jillclimb object_environment::recheck_after_effects
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let x = 0,
  calls = 0,
  mask = { x: false },
  o = {
    x: 1,
    get [Symbol.unscopables]() {
      ++calls;
      return mask;
    },
  };
with (o) x += (mask.x = true, delete o.x, 8);
checkEval(calls === 1 && o.x === 9 && x === 0, "true");


;__ce.end(undefined);
