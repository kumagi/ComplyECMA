/*---
description: jillclimb temporal_display::rounding
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Temporal.PlainTime(23, 59, 59, 999, 999, 999).toString({
  fractionalSecondDigits: 3,
  roundingMode: "ceil",
}) === "00:00:00.000", "true");


;__ce.end(undefined);
