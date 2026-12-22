/*---
description: jillclimb temporal_display::rounding_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Temporal.PlainTime(0, 0, 0, 125).toString({
  fractionalSecondDigits: 2.9,
  roundingMode: "halfEven",
}) === "00:00:00.12", "true");


;__ce.end(undefined);
