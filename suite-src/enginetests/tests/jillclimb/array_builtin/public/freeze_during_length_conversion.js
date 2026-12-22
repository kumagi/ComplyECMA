/*---
description: jillclimb array_builtin::public::freeze_during_length_conversion
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = [], reads = 0;
let value = {
  valueOf() {
    reads++;
    Object.freeze(a);
    return 0;
  },
};
checkEval(Reflect.set(a, "length", value) && reads === 2
  && !Reflect.set(a, "length", value) && reads === 2
  && Reflect.defineProperty(a, "length", { value }) && reads === 4, "true");


;__ce.end(undefined);
