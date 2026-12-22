/*---
description: jillclimb temporal_ops::addition
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const d = Temporal.PlainDate.from("2024-01-31");
checkEval(d.add("P1M1D").equals("2024-03-01"), "true");


;__ce.end(undefined);
