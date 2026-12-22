/*---
description: jillclimb temporal_builtin::conversions
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const z = new Temporal.Instant(1n).toZonedDateTimeISO("-02:30");
checkEval(z.offset === "-02:30" && z.timeZoneId === "-02:30" && z.day === 31
  && z.toInstant().epochNanoseconds === 1n, "true");


;__ce.end(undefined);
