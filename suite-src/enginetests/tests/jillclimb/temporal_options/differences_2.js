/*---
description: jillclimb temporal_options::differences_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const i = new Temporal.Instant(0n);
const j = new Temporal.Instant(3900000000000n);
checkEval(i.until(j).seconds === 3900
  && i.until(j, { largestUnit: "hours" }).minutes === 5, "true");


;__ce.end(undefined);
