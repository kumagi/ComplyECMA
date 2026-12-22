/*---
description: jillclimb array_builtin::public::sparse_concat_into_aliased_input
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const n = 3000000000, a = new Array(4), b = new Array(n);
a.constructor = {
  [Symbol.species]: function() {
    return b;
  },
};
b[n - 5] = 7;
b[n - 1] = 9;
checkEval(a.concat(b) === b && b.length === n + 4
  && b[n - 5] === 7 && b[n - 1] === 7 && b[n + 3] === 7
  && !(0 in b) && !(n in b), "true");


;__ce.end(undefined);
