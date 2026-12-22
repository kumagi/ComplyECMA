/*---
description: jillclimb math_sum::public::negative_rounding_boundary
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const x = -9007199254740992;
checkEval(Math.sumPrecise([x, 1]) === -9007199254740991
  && Math.sumPrecise([x, -1]) === x
  && Math.sumPrecise([x, -1, -Number.MIN_VALUE]) === -9007199254740994, "true");


;__ce.end(undefined);
