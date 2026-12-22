/*---
description: jillclimb temporal_builtin::nested_constructor_coercions
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let count = 256;
let obj = {
  valueOf: function() {
    if (count === 0) return 1;
    count -= 1;
    return new Temporal.PlainTime(obj).hour;
  },
};
checkEval(new Temporal.PlainTime(obj).hour === 1 && count === 0, "true");


;__ce.end(undefined);
