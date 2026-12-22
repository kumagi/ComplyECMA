/*---
description: jillclimb temporal_options::clocks_and_instants_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Temporal.Instant(-1n).round({
  smallestUnit: "second",
  roundingMode: "trunc",
})
  .epochNanoseconds === -1000000000n, "true");


;__ce.end(undefined);
