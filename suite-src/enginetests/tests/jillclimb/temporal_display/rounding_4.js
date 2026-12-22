/*---
description: jillclimb temporal_display::rounding_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Temporal.ZonedDateTime(1710053999999999999n, "America/New_York").toString({
  smallestUnit: "second",
  roundingMode: "ceil",
}) === "2024-03-10T03:00:00-04:00[America/New_York]", "true");


;__ce.end(undefined);
