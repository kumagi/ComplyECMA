/*---
description: jillclimb temporal_options::differences_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const dt = new Temporal.PlainDateTime(2001, 1, 1, 23);
checkEval(dt.until(new Temporal.PlainDateTime(2001, 1, 3, 1)).toString() === "P1DT2H", "true");


;__ce.end(undefined);
