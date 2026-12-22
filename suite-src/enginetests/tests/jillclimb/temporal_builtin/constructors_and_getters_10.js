/*---
description: jillclimb temporal_builtin::constructors_and_getters_10
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const z = new Temporal.ZonedDateTime(1710054000000000000n, "US/eastern");
checkEval(z.hour === 3 && z.hoursInDay === 23 && z.timeZoneId === "US/Eastern", "true");


;__ce.end(undefined);
