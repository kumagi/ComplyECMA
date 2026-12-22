/*---
description: jillclimb temporal_input::offset_date_limit
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const from = Temporal.ZonedDateTime.from;
const lower = "-271821-04-19T23:00-01:00[-01:00]";
const upper = "+275760-09-13T01:00+01:00[+01:00]";
const min = from(lower, { offset: "use" }), max = from(upper);
checkEval(min.epochNanoseconds === -8640000000000000000000n
  && max.epochNanoseconds === 8640000000000000000000n
  && min.equals(from(lower, { offset: "ignore" }))
  && Temporal.ZonedDateTime.compare(max, upper) === 0, "true");


;__ce.end(undefined);
