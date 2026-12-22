/*---
description: jillclimb temporal_options::clocks_and_instants_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Temporal.PlainTime(1, 3).round({
  smallestUnit: "minute",
  roundingIncrement: 2.8,
}).minute === 4, "true");


;__ce.end(undefined);
