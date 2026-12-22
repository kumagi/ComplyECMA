/*---
description: jillclimb temporal_builtin::conversions_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const paris = new Temporal.ZonedDateTime(-2208988800000000000n, "Europe/Paris");
checkEval(paris.offset === "+00:09:21", "true");


;__ce.end(undefined);
