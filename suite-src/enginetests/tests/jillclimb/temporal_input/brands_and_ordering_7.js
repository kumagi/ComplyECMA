/*---
description: jillclimb temporal_input::brands_and_ordering_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const z = new Temporal.ZonedDateTime(-1n, "US/Eastern");
checkEval(z.equals(z.withTimeZone("America/New_York"))
  && !z.equals(z.withTimeZone("-05:00")), "true");


;__ce.end(undefined);
