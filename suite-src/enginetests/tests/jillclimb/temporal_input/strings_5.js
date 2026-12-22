/*---
description: jillclimb temporal_input::strings_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Temporal.PlainTime.from("T03:04:05,000000006").nanosecond === 6, "true");


;__ce.end(undefined);
