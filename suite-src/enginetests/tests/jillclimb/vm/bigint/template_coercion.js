/*---
description: jillclimb vm::bigint::template_coercion
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let trace = 0;
let input = {
  valueOf: function() {
    trace = 2;
    return 1n;
  },
  toString: function() {
    trace = 1;
    return -9007199254740993n;
  },
};
checkEval(`x${input}:${trace}` === "x-9007199254740993:1", "true");


;__ce.end(undefined);
