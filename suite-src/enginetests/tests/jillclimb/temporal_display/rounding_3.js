/*---
description: jillclimb temporal_display::rounding_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Temporal.Instant(-1n).toString({ smallestUnit: "second", timeZone: "UTC" })
  === "1969-12-31T23:59:59+00:00", "true");


;__ce.end(undefined);
