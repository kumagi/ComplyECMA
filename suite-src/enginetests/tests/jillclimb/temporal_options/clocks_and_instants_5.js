/*---
description: jillclimb temporal_options::clocks_and_instants_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Temporal.PlainTime(23, 59, 59, 600).round("seconds").toString()
  === "00:00:00", "true");


;__ce.end(undefined);
