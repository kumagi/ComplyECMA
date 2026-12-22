/*---
description: jillclimb temporal_display::rounding_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Temporal.Instant(0n).toString({
  timeZone: new Temporal.ZonedDateTime(5n, "-03:30"),
})
  === "1969-12-31T20:30:00-03:30", "true");


;__ce.end(undefined);
