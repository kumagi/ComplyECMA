/*---
description: jillclimb temporal_options::differences_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const date = new Temporal.PlainDate(2024, 2, 28);
checkEval(date.until(new Temporal.PlainDate(2024, 3, 1)).days === 2, "true");


;__ce.end(undefined);
