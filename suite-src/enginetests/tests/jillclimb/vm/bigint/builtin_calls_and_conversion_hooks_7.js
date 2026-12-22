/*---
description: jillclimb vm::bigint::builtin_calls_and_conversion_hooks_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
let a = {
  valueOf: function() {
    n = 1;
    return 4;
  },
};
let b = {
  valueOf: function() {
    n += 2;
    return "17";
  },
};
checkEval(BigInt.asUintN(a, b) === 1n && n === 3, "true");


;__ce.end(undefined);
