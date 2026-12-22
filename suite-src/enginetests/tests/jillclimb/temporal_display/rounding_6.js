/*---
description: jillclimb temporal_display::rounding_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Temporal.PlainTime(2, 3, 4, 5).toString({
  fractionalSecondDigits: 1,
  smallestUnit: "microseconds",
}) === "02:03:04.005000", "true");


;__ce.end(undefined);
