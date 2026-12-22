/*---
description: jillclimb math_sum::public::negative_smallest_normal
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const normal = -2.2250738585072014e-308, tiny = Number.MIN_VALUE;
checkEval(Math.sumPrecise([normal]) === normal
  && Math.sumPrecise([normal + tiny, -tiny]) === normal, "true");


;__ce.end(undefined);
