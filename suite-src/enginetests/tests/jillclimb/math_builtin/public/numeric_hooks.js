/*---
description: jillclimb math_builtin::public::numeric_hooks
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let order = 0;
const left = {
  valueOf: function() {
    order = 1;
    return "2";
  },
};
const right = {};
right[Symbol.toPrimitive] = function(hint) {
  if (hint === "number") order = order * 10 + 2;
  return Math.floor(3.9);
};
checkEval(Math.pow(left, right) === 8 && order === 12, "true");


;__ce.end(undefined);
