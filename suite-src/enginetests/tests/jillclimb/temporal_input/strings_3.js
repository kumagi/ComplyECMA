/*---
description: jillclimb temporal_input::strings_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Temporal.Duration.from("-P1DT1.25H").toString() === "-P1DT1H15M", "true");


;__ce.end(undefined);
