/*---
description: jillclimb math_builtin::public::late_throw
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const error = {};
let count = 0;
const a = {
  valueOf: function() {
    count++;
    throw error;
  },
};
const b = {
  valueOf: function() {
    count++;
    return 42;
  },
};
let caught = false;
try {
  Math.max(NaN, a, b);
} catch (e) {
  caught = e === error;
}
checkEval(caught && count === 1, "true");


;__ce.end(undefined);
