/*---
description: jillclimb temporal_input::strings_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Temporal.PlainDate.from("2024-02-29T18:00+01:00[Europe/Paris]").day === 29, "true");


;__ce.end(undefined);
