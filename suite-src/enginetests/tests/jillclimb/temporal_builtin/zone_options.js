/*---
description: jillclimb temporal_builtin::zone_options
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const dt = new Temporal.PlainDateTime(2024, 3, 10, 2, 30);
const early = dt.toZonedDateTime("America/New_York", {
  disambiguation: "earlier",
});
checkEval(early.hour === 1 && early.offset === "-05:00", "true");


;__ce.end(undefined);
