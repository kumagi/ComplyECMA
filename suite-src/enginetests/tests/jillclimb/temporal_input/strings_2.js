/*---
description: jillclimb temporal_input::strings_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Temporal.Instant.from({
  toString() {
    return "1970-01-01T00:01+00:01";
  },
}).epochNanoseconds === 0n, "true");


;__ce.end(undefined);
