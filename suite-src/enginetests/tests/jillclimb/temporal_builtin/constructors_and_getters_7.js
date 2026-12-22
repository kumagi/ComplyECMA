/*---
description: jillclimb temporal_builtin::constructors_and_getters_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const i = new Temporal.Instant(-1n);
checkEval(i.epochMilliseconds === -1 && i.epochNanoseconds === -1n, "true");


;__ce.end(undefined);
