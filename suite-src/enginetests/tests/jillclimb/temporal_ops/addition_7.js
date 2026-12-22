/*---
description: jillclimb temporal_ops::addition_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Temporal.Duration.from("P1D").subtract("PT25H").toString() === "-PT1H", "true");


;__ce.end(undefined);
