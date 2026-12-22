/*---
description: jillclimb temporal_options::differences
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const a = new Temporal.PlainTime(1, 23, 4);
const b = new Temporal.PlainTime(1, 23, 5, 500);
const o = { smallestUnit: "second", roundingMode: "ceil" };
checkEval(a.until(b, o).seconds === 2 && a.since(b, o).seconds === -1
  && b.since(a, o).seconds === 2 && a.until(b).milliseconds === 500, "true");


;__ce.end(undefined);
