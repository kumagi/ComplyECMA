/*---
description: jillclimb temporal_display::rounding_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Temporal.PlainDateTime(1999, 12, 31, 23, 59, 59, 999, 999, 999).toString({
  smallestUnit: "minutes",
  roundingMode: "halfExpand",
}) === "2000-01-01T00:00", "true");


;__ce.end(undefined);
