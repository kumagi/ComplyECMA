/*---
description: jillclimb vm::bigint::integer_operators_12
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let trace = "";
let l = {
  valueOf: function() {
    trace += "L";
    return 7n;
  },
};
let r = {
  valueOf: function() {
    trace += "R";
    return l - 3n;
  },
};
checkEval(l * r === 28n && trace === "LRL", "true");


;__ce.end(undefined);
