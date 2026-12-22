/*---
description: jillclimb temporal_builtin::calendar_fields_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Temporal.PlainDate(1970, 1, 1, "buddhist").year === 2513
  && new Temporal.PlainDate(1912, 1, 1, "roc").year === 1, "true");


;__ce.end(undefined);
