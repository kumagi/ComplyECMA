/*---
description: jillclimb temporal_input::strings_11
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Temporal.ZonedDateTime.from("1970-01-01T00:00Z[-05:00]", { offset: "ignore" })
  .epochNanoseconds === 0n, "true");


;__ce.end(undefined);
