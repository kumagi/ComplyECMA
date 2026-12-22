/*---
description: jillclimb temporal_options::clocks_and_instants_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Temporal.PlainDateTime(1999, 12, 31, 12).round("day").toString()
  === "2000-01-01T00:00:00", "true");


;__ce.end(undefined);
