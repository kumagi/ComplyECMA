/*---
description: jillclimb vm::bigint::integer_operators_14
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(0n < {
  valueOf: function() {
    return 0.5;
  },
}, "true");


;__ce.end(undefined);
