/*---
description: jillclimb temporal_input::property_bags_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Temporal.PlainTime.from({ hour: 1e300, minute: -123, second: 5.9 }).toString()
  === "23:00:05", "true");


;__ce.end(undefined);
