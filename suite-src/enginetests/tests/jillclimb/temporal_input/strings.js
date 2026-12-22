/*---
description: jillclimb temporal_input::strings
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Temporal.Instant.from("1970-01-01T00:00:00.000000001Z[u-ca=bad]")
  .epochNanoseconds === 1n, "true");


;__ce.end(undefined);
