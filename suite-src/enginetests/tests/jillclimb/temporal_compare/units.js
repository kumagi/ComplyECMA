/*---
description: jillclimb temporal_compare::units
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const cmp = Temporal.Duration.compare;
checkEval(cmp("P1D", "PT24H") === 0, "true");


;__ce.end(undefined);
