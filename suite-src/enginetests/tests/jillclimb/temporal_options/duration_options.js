/*---
description: jillclimb temporal_options::duration_options
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const half = new Temporal.Duration(0, 0, 0, 14, 12);
const start = new Temporal.PlainDate(2024, 2, 1);
checkEval(half.total({ unit: "month", relativeTo: start }) === 0.5, "true");


;__ce.end(undefined);
