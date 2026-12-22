/*---
description: jillclimb temporal_input::strings_12
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Temporal.ZonedDateTime.from("2011-12-30[Pacific/Apia]").day === 31, "true");


;__ce.end(undefined);
