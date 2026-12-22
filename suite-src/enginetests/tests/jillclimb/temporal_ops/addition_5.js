/*---
description: jillclimb temporal_ops::addition_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Temporal.Instant(-1n).subtract({ nanoseconds: -1 }).epochNanoseconds === 0n, "true");


;__ce.end(undefined);
