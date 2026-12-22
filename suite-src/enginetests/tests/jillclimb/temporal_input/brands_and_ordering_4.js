/*---
description: jillclimb temporal_input::brands_and_ordering_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Temporal.PlainTime.compare({ hour: 1 }, "01:00:00.000000001") === -1, "true");


;__ce.end(undefined);
