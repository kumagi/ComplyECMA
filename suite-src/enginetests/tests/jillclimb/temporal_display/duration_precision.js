/*---
description: jillclimb temporal_display::duration_precision
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const duration = new Temporal.Duration(0, 0, 0, 1, 24);
checkEval(duration.toString() === "P1DT24H"
  && duration.toString({ fractionalSecondDigits: 9 }) === "P1DT24H0.000000000S"
  && duration.toString({ smallestUnit: "nanoseconds" })
    === "P1DT24H0.000000000S"
  && duration.toString({ fractionalSecondDigits: 8 }) === "P2DT0.00000000S", "true");


;__ce.end(undefined);
