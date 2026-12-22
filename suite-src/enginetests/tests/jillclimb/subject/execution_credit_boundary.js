/*---
description: jillclimb subject::execution_credit_boundary
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let i = 0;
while (i < 256) i++;
checkEval(i, "256");


;__ce.end(undefined);
