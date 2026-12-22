/*---
description: jillclimb temporal_ops::transitions
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const z = Temporal.ZonedDateTime.from("2024-03-09T12:00[America/New_York]");
checkEval(z.add("P1D").hour === 12 && z.add("PT24H").hour === 13, "true");


;__ce.end(undefined);
