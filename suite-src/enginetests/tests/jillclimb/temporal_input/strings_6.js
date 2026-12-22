/*---
description: jillclimb temporal_input::strings_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Temporal.PlainTime.from("2024-02-29T23:59:60").second === 59, "true");


;__ce.end(undefined);
