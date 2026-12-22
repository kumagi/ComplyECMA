/*---
description: jillclimb temporal_builtin::constructors_and_getters_9
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Temporal.Instant.fromEpochMilliseconds(-1).epochNanoseconds === -1000000n, "true");


;__ce.end(undefined);
