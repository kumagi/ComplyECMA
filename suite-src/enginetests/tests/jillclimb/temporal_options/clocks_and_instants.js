/*---
description: jillclimb temporal_options::clocks_and_instants
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const t = new Temporal.PlainTime(1, 10);
const opt = {
  smallestUnit: "minutes",
  roundingIncrement: 20,
  roundingMode: "halfEven",
};
checkEval(t.round(opt).toString() === "01:00:00", "true");


;__ce.end(undefined);
