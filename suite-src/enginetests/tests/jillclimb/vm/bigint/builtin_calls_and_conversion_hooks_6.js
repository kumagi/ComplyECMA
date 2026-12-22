/*---
description: jillclimb vm::bigint::builtin_calls_and_conversion_hooks_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(BigInt({
  valueOf: function() {
    return 7;
  },
}) === 7n, "true");


;__ce.end(undefined);
