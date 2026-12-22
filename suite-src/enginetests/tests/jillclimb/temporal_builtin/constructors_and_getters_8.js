/*---
description: jillclimb temporal_builtin::constructors_and_getters_8
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Temporal.Instant.fromEpochNanoseconds("8640000000000000000000")
  .epochMilliseconds === 8640000000000000, "true");


;__ce.end(undefined);
