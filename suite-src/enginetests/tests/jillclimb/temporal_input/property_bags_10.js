/*---
description: jillclimb temporal_input::property_bags_10
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Temporal.Duration.from({ months: 1, minutes: 2 }).with({ months: 3 }).toString()
  === "P3MT2M", "true");


;__ce.end(undefined);
