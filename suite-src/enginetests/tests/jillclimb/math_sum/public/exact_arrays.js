/*---
description: jillclimb math_sum::public::exact_arrays
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let s = Math.sumPrecise, big = 1e308;
checkEval(s([-1]) === -1 && s([big, 1, -big]) === 1
  && s([big, big, -big, -big, 5e-324]) === 5e-324
  && 1 / s([]) === -Infinity && 1 / s([-0, -0]) === -Infinity
  && 1 / s([1, -1, -0]) === Infinity && s([big, big]) === Infinity, "true");


;__ce.end(undefined);
