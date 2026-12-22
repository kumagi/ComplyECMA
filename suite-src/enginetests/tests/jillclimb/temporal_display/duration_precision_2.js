/*---
description: jillclimb temporal_display::duration_precision_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Temporal.Duration(0, 0, 0, 0, 0, 0, 0, -500).toString({
  smallestUnit: "second",
  roundingMode: "halfCeil",
}) === "PT0S", "true");


;__ce.end(undefined);
